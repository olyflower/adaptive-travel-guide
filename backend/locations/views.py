from django.db.models import BooleanField, Case, F, Q, Value, When
from pgvector.django import CosineDistance
from rest_framework import status
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from config.constants import (
    MAX_RECOMMENDATIONS,
    MIN_RECOMMENDATIONS,
    RECOMMENDATION_SIMILARITY_THRESHOLD,
)

from .models import City, Location
from .serializers import CitySerializer, LocationSerializer


class CityListView(ListAPIView):
    """
    Provides a simple list of all supported cities in the system
    """

    queryset = City.objects.all()
    serializer_class = CitySerializer


class RecommendationView(APIView):
    """
    Returns places of the city that match the user interests best
    """

    permission_classes = [IsAuthenticated]

    @staticmethod
    def has_interests(user_profile):
        """The user described the interests or selected at least one option"""

        if not user_profile:
            return False

        return bool(
            user_profile.interests_embedding is not None
            or (user_profile.preferences_text or "").strip()
            or user_profile.user.preferences.exists()
        )

    @staticmethod
    def get_locations(city, user_profile):
        """
        Selects places by similarity to the user interests

        If there are too few similar places, adds the closest of the others,
        so the list is never empty for a city that has places.
        Without an embedding, places from the selected categories go first
        """

        queryset = Location.objects.select_related("city", "category").filter(city=city)

        if user_profile.interests_embedding is None:
            category_ids = list(
                user_profile.user.preferences.values_list(
                    "preference_option__category_id", flat=True
                )
            )
            queryset = queryset.annotate(
                is_preferred=Case(
                    When(category_id__in=category_ids, then=Value(True)),
                    default=Value(False),
                    output_field=BooleanField(),
                )
            )
            return list(queryset.order_by("-is_preferred", "id")[:MAX_RECOMMENDATIONS])

        closest = list(
            queryset.annotate(
                distance=CosineDistance("embedding", user_profile.interests_embedding)
            ).order_by(F("distance").asc(nulls_last=True), "id")[:MAX_RECOMMENDATIONS]
        )

        # The list is sorted, so similar places are always at the beginning
        similar_count = sum(
            location.distance is not None
            and location.distance < RECOMMENDATION_SIMILARITY_THRESHOLD
            for location in closest
        )
        return closest[: max(similar_count, MIN_RECOMMENDATIONS)]

    def get(self, request):
        target_city = request.query_params.get("city")
        user_profile = getattr(request.user, "userprofile", None)

        if not self.has_interests(user_profile):
            return Response(
                {"error": "Fill profile"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not target_city:
            return Response(
                {"error": "City parameter is required"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        target_city = target_city.strip()

        city = City.objects.filter(
            Q(name_uk__iexact=target_city)
            | Q(name_en__iexact=target_city)
            | Q(name__iexact=target_city)
        ).first()

        if not city:
            return Response(
                {"error": "City not found"},
                status=status.HTTP_404_NOT_FOUND,
            )

        locations = self.get_locations(city, user_profile)

        city_data = CitySerializer(city).data
        locations_data = LocationSerializer(
            locations,
            many=True,
            context={"request": request},
        ).data

        return Response(
            {
                "city": city_data,
                "locations": locations_data,
            }
        )

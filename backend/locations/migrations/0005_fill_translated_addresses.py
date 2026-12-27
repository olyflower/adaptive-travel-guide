from django.db import migrations
from django.db.models import F

# Ukrainian place name: English address
ENGLISH_ADDRESSES = {
    "Оперний театр": "1 Teatralnyi Lane, Odesa, 65000, Ukraine",
    "Ринок Привоз": "14 Pryvozna St, Odesa, 65000, Ukraine",
    "Пляж Аркадія": "Arkadiiska Alley, Odesa, 65000, Ukraine",
    "Hotel Bristol": "15 Italiiska St, Odesa, 65026, Ukraine",
    "Ресторан «Дача»": "85 Frantsuzkyi Blvd, bldg. 15, Odesa, 65000, Ukraine",
    "Діснейленд Париж": "Bd de Parc, 77700 Coupvray, France",
    "Скалодром": "7 Chkalovskyi Beach, Trasa Zdorovia, Odesa, 65000, Ukraine",
    "City Center": "2 Nebesnoi Sotni Ave, Odesa, 65101, Ukraine",
    "Одеський літературний музей": "2 Lanzheronivska St, Odesa, 65000, Ukraine",
    "Ботанічний Сад Одеського Національного Університету": (
        "87 Frantsuzkyi Blvd, Odesa, 65000, Ukraine"
    ),
    "Одеса-Головна": "2 Pryvokzalna Sq, Odesa, 65000, Ukraine",
    "Потьомкінські сходи": "Odesa, 65000, Ukraine",
    "Ibiza Beach Club": "Arcadia Beach, Odesa, 65000, Ukraine",
    "Аквапарк Одеса": "Ovidiopolska Doroha, Avanhard, Odesa Oblast, 67806, Ukraine",
    "Компот": "1 Admiralskyi Ave, Odesa, 65009, Ukraine",
    "Foundation Coffee Place": (
        "19 Sviatoslava Karavanskoho St, Odesa, 65026, Ukraine"
    ),
    "Автовокзал": "5 Novoshchipnyi Riad St, Odesa, 65000, Ukraine",
    "Міжнародний аеропорт Одеса": "Odesa, Ukraine",
    "Лувр": "75001 Paris, France",
    "Ейфелева вежа": "Av. Gustave Eiffel, 75007 Paris, France",
    "Нотр-Дам де Парі": ("6 Parvis Notre-Dame - Pl. Jean-Paul II, 75004 Paris, France"),
    "Монмартр": "75018 Paris, France",
    "Moulin Rouge": "82 Bd de Clichy, 75018 Paris, France",
    "Hotel Ritz Paris": "15 Pl. Vendôme, 75001 Paris, France",
    "Аеропорт Шарль-де-Голль": "95700 Roissy-en-France, France",
    "Le Jules Verne": "Eiffel Tower, Av. Gustave Eiffel, 75007 Paris, France",
    "Café de Flore": "172 Bd Saint-Germain, 75006 Paris, France",
    "Châtelet–Les Halles": "75001 Paris, France",
    "Сена, річка": "75004 Paris, France",
    "Parc des Princes": "24 Rue du Commandant Guilbaud, 75016 Paris, France",
}

# Ukrainian addresses that were partly in another language or had extra text
FIXED_UKRAINIAN_ADDRESSES = {
    "Пляж Аркадія": "Аркадійська алея, Одеса, Одеська область, Україна, 65000",
    "Hotel Bristol": "Італійська вулиця, 15, Одеса, Одеська область, Україна, 65026",
    "Ресторан «Дача»": (
        "Французький бульвар, 85, корп. 15, Одеса, Одеська область, Україна, 65000"
    ),
    "Діснейленд Париж": "Bd de Parc, 77700 Coupvray, Франція",
    "Скалодром": (
        "Траса здоров'я, пляж Чкаловський, 7, Одеса, Одеська область, Україна, 65000"
    ),
    "Ibiza Beach Club": "Пляж Аркадія, Одеса, Одеська область, Україна, 65000",
    "Автовокзал": ("вулиця Новощіпний Ряд, 5, Одеса, Одеська область, Україна, 65000"),
    "Лувр": "75001 Париж, Франція",
    "Ейфелева вежа": "Av. Gustave Eiffel, 75007 Париж, Франція",
    "Нотр-Дам де Парі": (
        "6 Parvis Notre-Dame - Pl. Jean-Paul II, 75004 Париж, Франція"
    ),
    "Moulin Rouge": "82 Bd de Clichy, 75018 Париж, Франція",
    "Hotel Ritz Paris": "15 Pl. Vendôme, 75001 Париж, Франція",
    "Le Jules Verne": ("Ейфелева вежа, Av. Gustave Eiffel, 75007 Париж, Франція"),
    "Café de Flore": "172 Bd Saint-Germain, 75006 Париж, Франція",
    "Parc des Princes": "24 Rue du Commandant Guilbaud, 75016 Париж, Франція",
}


def fill_addresses(apps, schema_editor):
    """
    Keeps existing addresses as Ukrainian and adds the English versions
    """

    Location = apps.get_model("locations", "Location")

    Location.objects.update(address_uk=F("address"))

    for name, address in FIXED_UKRAINIAN_ADDRESSES.items():
        Location.objects.filter(name_uk=name).update(
            address=address, address_uk=address
        )

    for name, address in ENGLISH_ADDRESSES.items():
        Location.objects.filter(name_uk=name).update(address_en=address)


class Migration(migrations.Migration):

    dependencies = [
        ("locations", "0004_translate_location_address"),
    ]

    operations = [
        migrations.RunPython(fill_addresses, migrations.RunPython.noop),
    ]

FROM python:3.12-slim

RUN apt-get update && apt-get install -y \
    libpq-dev \
    gcc \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Pre-download the embedding model at build time (not at container start).
# This avoids network + unpacking load competing with gunicorn boot for RAM,
# and skips unused files (onnx export, eval yaml reports).
RUN python -c "from huggingface_hub import snapshot_download; snapshot_download(repo_id='minishlab/potion-multilingual-128M', allow_patterns=['*.safetensors', '*.json', '*.txt', 'tokenizer*'], ignore_patterns=['onnx/*', '.eval_results/*'])"


ENV HF_HUB_OFFLINE=1
ENV PYTHONUNBUFFERED=1

COPY . .

EXPOSE 8000

CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--access-logfile", "-", "--error-logfile", "-", "config.wsgi:application"]

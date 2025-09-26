PY=python
PIP=pip

.PHONY: setup dev migrate seed test train fmt lint

setup:
	$(PIP) install -r requirements.txt

dev:
	uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

migrate:
	alembic revision --autogenerate -m "init" || true
	alembic upgrade head || true

seed:
	$(PY) scripts/seed_demo.py

train:
	$(PY) -m ml.train --data ./ml/data/training.parquet --out ./ml/artifacts/ews_lgbm.pkl || true

test:
	pytest -q

fmt:
	black . && isort .

lint:
	ruff . || true


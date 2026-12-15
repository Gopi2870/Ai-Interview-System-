from fastapi import APIRouter
from app.services.i18n_service import SUPPORTED_LOCALES
from app.services.subscription_service import PLAN_FEATURES

router = APIRouter(prefix="/saas", tags=["SaaS"])


@router.get("/plans")
def list_plans():
    return {plan: sorted(features) for plan, features in PLAN_FEATURES.items()}


@router.get("/locales")
def list_locales():
    return SUPPORTED_LOCALES

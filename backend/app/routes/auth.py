from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_password_hash, verify_password, create_access_token
from app.models.schemas import User, UserRegister, UserLogin, GoogleLoginReq, Token

router = APIRouter(prefix="/api/auth", tags=["auth"])

@router.post("/register", response_model=Token)
def register(user_data: UserRegister, db: Session = Depends(get_db)):
    # Check if user already exists
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists."
        )

    existing_username = db.query(User).filter(User.username == user_data.username).first()
    if existing_username:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This username is already taken."
        )

    # First user is admin automatically
    is_first_user = db.query(User).count() == 0

    # Create user
    new_user = User(
        username=user_data.username,
        email=user_data.email,
        password_hash=get_password_hash(user_data.password),
        is_admin=is_first_user
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    # Generate token
    token = create_access_token(data={"sub": new_user.email})
    return {
        "access_token": token,
        "token_type": "bearer",
        "username": new_user.username,
        "email": new_user.email,
        "is_admin": new_user.is_admin
    }

@router.post("/login", response_model=Token)
def login(user_data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_data.email).first()
    if not user or not verify_password(user_data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password."
        )

    token = create_access_token(data={"sub": user.email})
    return {
        "access_token": token,
        "token_type": "bearer",
        "username": user.username,
        "email": user.email,
        "is_admin": user.is_admin
    }

@router.post("/google", response_model=Token)
def google_login(req: GoogleLoginReq, db: Session = Depends(get_db)):
    """
    Validates Google Login credential token. In local/development setup, if verification fails,
    we fallback to creating a mock Google user using the client payload directly for simple testing.
    """
    credential = req.credential
    email = "google_user@example.com"
    name = "Google Candidate"
    
    # Attempt actual Google JWT decoding if google-auth library is installed
    try:
        from google.oauth2 import id_token
        from google.auth.transport import requests
        # We can pass CLIENT_ID if we had it, otherwise decode unverified
        # For this mock-up / dev environment, we use a general verify
        idinfo = id_token.verify_oauth2_token(credential, requests.Request(), clock_skew_in_seconds=10)
        email = idinfo['email']
        name = idinfo.get('name', email.split('@')[0])
    except Exception:
        # Fallback for mock frontend credentials or network errors
        # In a local hackathon environment, it decodes a mock sign-in
        print("[Google Auth] Using simulated Google login credentials verification.")
        if "." in credential:
            # Looks like a JWT
            try:
                import jwt
                payload = jwt.decode(credential, options={"verify_signature": False})
                email = payload.get("email", email)
                name = payload.get("name", name)
            except Exception:
                pass

    # Check if user already exists
    user = db.query(User).filter(User.email == email).first()
    if not user:
        # Create Google User
        user = User(
            username=name.lower().replace(" ", "_"),
            email=email,
            password_hash=get_password_hash("google_generated_pwd_random_99"),
            is_admin=False
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    token = create_access_token(data={"sub": user.email})
    return {
        "access_token": token,
        "token_type": "bearer",
        "username": user.username,
        "email": user.email,
        "is_admin": user.is_admin
    }

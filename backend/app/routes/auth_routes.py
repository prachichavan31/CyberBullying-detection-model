from fastapi import APIRouter, HTTPException
from app.schemas.auth_schema import RegisterSchema, LoginSchema
from app.database import users_collection
from app.utils.security import hash_password, verify_password
from app.utils.jwt_handler import create_access_token

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register")
def register_user(user: RegisterSchema):
    try:
        print("REGISTER PAYLOAD:", user.dict())

        if user.password != user.confirm_password:
            raise HTTPException(status_code=400, detail="Passwords do not match")

        if len(user.password.encode("utf-8")) > 72:
            raise HTTPException(status_code=400, detail="Password must be 72 bytes or less")

        existing = users_collection.find_one({"email": user.email})
        if existing:
            raise HTTPException(status_code=400, detail="Email already exists")

        hashed = hash_password(user.password)

        new_user = {
            "username": user.username,
            "email": user.email,
            "password": hashed,
            "role": "user"
        }

        users_collection.insert_one(new_user)

        return {"message": "User registered successfully"}

    except HTTPException as he:
        raise he
    except Exception as e:
        print("REGISTER ERROR:", repr(e))
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/login")
def login_user(user: LoginSchema):
    db_user = users_collection.find_one({"email": user.email})
    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({
        "sub": db_user["email"],
        "user_id": str(db_user["_id"]),
        "role": db_user.get("role", "user")
    })

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": str(db_user["_id"]),
            "username": db_user["username"],
            "email": db_user["email"],
            "role": db_user.get("role", "user")
        }
    }
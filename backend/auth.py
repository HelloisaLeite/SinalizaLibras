import os
from datetime import datetime, timedelta, timezone

import jwt
from dotenv import load_dotenv
from pwdlib import PasswordHash
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db_connection
from models import Usuario

load_dotenv()

password_hash = PasswordHash.recommended()

SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

if not SECRET_KEY:
    raise ValueError("SECRET_KEY não encontrada no arquivo .env")

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/usuarios/login"
)


def verificar_senha(senha, senha_hash):
    return password_hash.verify(senha, senha_hash)


def gerar_hash_senha(senha):
    return password_hash.hash(senha)


def criar_token_acesso(usuario_id):
    expiracao = datetime.now(timezone.utc) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    dados = {
        "sub": str(usuario_id),
        "exp": expiracao
    }

    return jwt.encode(
        dados,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


async def autenticar_usuario(db, email, senha):
    resultado = await db.execute(
        select(Usuario).where(Usuario.email == email)
    )

    usuario = resultado.scalar_one_or_none()

    if not usuario:
        return None

    if not verificar_senha(senha, usuario.senha_hash):
        return None

    return usuario


async def obter_usuario_atual(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db_connection)
):
    erro = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Não foi possível validar as credenciais.",
        headers={"WWW-Authenticate": "Bearer"}
    )

    try:
        dados = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        usuario_id = int(dados.get("sub"))

    except (jwt.InvalidTokenError, TypeError, ValueError):
        raise erro

    resultado = await db.execute(
        select(Usuario).where(Usuario.id == usuario_id)
    )

    usuario = resultado.scalar_one_or_none()

    if usuario is None or not usuario.ativo:
        raise erro

    return usuario
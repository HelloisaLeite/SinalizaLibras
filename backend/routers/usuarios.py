from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db_connection
from models import Usuario
from schemas import UsuarioCadastro, UsuarioLogin, UsuarioResposta
from auth import (
    gerar_hash_senha,
    autenticar_usuario,
    criar_token_acesso
)

router = APIRouter(prefix="/usuarios", tags=["Usuários"])


@router.post("/cadastro", response_model=UsuarioResposta)
async def cadastrar_usuario(
    dados: UsuarioCadastro,
    db: AsyncSession = Depends(get_db_connection)
):
    resultado = await db.execute(
        select(Usuario).where(Usuario.email == dados.email)
    )

    if resultado.scalar_one_or_none():
        raise HTTPException(
            status_code=400,
            detail="E-mail já cadastrado."
        )

    novo_usuario = Usuario(
        nome=dados.nome,
        email=dados.email,
        senha_hash=gerar_hash_senha(dados.senha)
    )

    db.add(novo_usuario)
    await db.commit()
    await db.refresh(novo_usuario)

    return novo_usuario


@router.post("/login")
async def login_usuario(
    dados: UsuarioLogin,
    db: AsyncSession = Depends(get_db_connection)
):
    usuario = await autenticar_usuario(
        db, dados.email, dados.senha
    )

    if not usuario or not usuario.ativo:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="E-mail ou senha incorretos."
        )

    token = criar_token_acesso(usuario.id)

    return {
        "access_token": token,
        "token_type": "bearer"
    }
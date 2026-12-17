from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db_connection
from models import Categoria
from schemas import CategoriaCriar, CategoriaResposta

router = APIRouter(prefix="/categorias", tags=["Categorias"])


@router.get("/", response_model=list[CategoriaResposta])
async def listar_categorias(db: AsyncSession = Depends(get_db_connection)):
    resultado = await db.execute(
        select(Categoria).order_by(Categoria.ordem)
    )
    return resultado.scalars().all()


@router.get("/{categoria_id}", response_model=CategoriaResposta)
async def buscar_categoria(
    categoria_id: int,
    db: AsyncSession = Depends(get_db_connection)
):
    resultado = await db.execute(
        select(Categoria).where(Categoria.id == categoria_id)
    )
    categoria = resultado.scalar_one_or_none()

    if categoria is None:
        raise HTTPException(status_code=404, detail="Categoria não encontrada.")

    return categoria


@router.post("/", response_model=CategoriaResposta, status_code=201)
async def criar_categoria(
    dados: CategoriaCriar,
    db: AsyncSession = Depends(get_db_connection)
):
    nova_categoria = Categoria(**dados.model_dump())

    db.add(nova_categoria)
    await db.commit()
    await db.refresh(nova_categoria)

    return nova_categoria


@router.put("/{categoria_id}", response_model=CategoriaResposta)
async def atualizar_categoria(
    categoria_id: int,
    dados: CategoriaCriar,
    db: AsyncSession = Depends(get_db_connection)
):
    resultado = await db.execute(
        select(Categoria).where(Categoria.id == categoria_id)
    )
    categoria = resultado.scalar_one_or_none()

    if categoria is None:
        raise HTTPException(status_code=404, detail="Categoria não encontrada.")

    for campo, valor in dados.model_dump().items():
        setattr(categoria, campo, valor)

    await db.commit()
    await db.refresh(categoria)

    return categoria


@router.delete("/{categoria_id}", status_code=204)
async def excluir_categoria(
    categoria_id: int,
    db: AsyncSession = Depends(get_db_connection)
):
    resultado = await db.execute(
        select(Categoria).where(Categoria.id == categoria_id)
    )
    categoria = resultado.scalar_one_or_none()

    if categoria is None:
        raise HTTPException(status_code=404, detail="Categoria não encontrada.")

    await db.delete(categoria)
    await db.commit()
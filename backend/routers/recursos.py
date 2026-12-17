from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from database import get_db_connection
from models import Recurso
from schemas import RecursoCriar, RecursoResposta

router = APIRouter(prefix="/recursos", tags=["Recursos"])


@router.get("/", response_model=list[RecursoResposta])
async def listar_recursos(db: AsyncSession = Depends(get_db_connection)):
    resultado = await db.execute(select(Recurso))
    return resultado.scalars().all()


@router.get("/{recurso_id}", response_model=RecursoResposta)
async def buscar_recurso(
    recurso_id: int,
    db: AsyncSession = Depends(get_db_connection)
):
    resultado = await db.execute(
        select(Recurso).where(Recurso.id == recurso_id)
    )
    recurso = resultado.scalar_one_or_none()

    if recurso is None:
        raise HTTPException(status_code=404, detail="Recurso não encontrado.")

    return recurso


@router.post("/", response_model=RecursoResposta, status_code=201)
async def criar_recurso(
    dados: RecursoCriar,
    db: AsyncSession = Depends(get_db_connection)
):
    novo_recurso = Recurso(**dados.model_dump())

    db.add(novo_recurso)
    await db.commit()
    await db.refresh(novo_recurso)

    return novo_recurso


@router.put("/{recurso_id}", response_model=RecursoResposta)
async def atualizar_recurso(
    recurso_id: int,
    dados: RecursoCriar,
    db: AsyncSession = Depends(get_db_connection)
):
    resultado = await db.execute(
        select(Recurso).where(Recurso.id == recurso_id)
    )
    recurso = resultado.scalar_one_or_none()

    if recurso is None:
        raise HTTPException(status_code=404, detail="Recurso não encontrado.")

    for campo, valor in dados.model_dump().items():
        setattr(recurso, campo, valor)

    await db.commit()
    await db.refresh(recurso)

    return recurso


@router.delete("/{recurso_id}", status_code=204)
async def excluir_recurso(
    recurso_id: int,
    db: AsyncSession = Depends(get_db_connection)
):
    resultado = await db.execute(
        select(Recurso).where(Recurso.id == recurso_id)
    )
    recurso = resultado.scalar_one_or_none()

    if recurso is None:
        raise HTTPException(status_code=404, detail="Recurso não encontrado.")

    await db.delete(recurso)
    await db.commit()
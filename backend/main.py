
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import usuarios, recursos, categorias, legislacoes

app = FastAPI(
    title="Sinaliza Libras",
    description="Guia para quem deseja aprender Libras",
    version="1.0.0"
)

# Configuração do CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def inicio():
    return {"mensagem": "API Sinaliza Libras funcionando!"}


app.include_router(usuarios.router)
app.include_router(recursos.router)
app.include_router(categorias.router)
app.include_router(legislacoes.router)

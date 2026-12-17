from fastapi import FastAPI

from routers import usuarios, recursos, categorias, legislacoes

app = FastAPI(
    title="Sinaliza Libras",
    description="Guia para quem deseja aprender Libras",
    version="1.0.0"
)


@app.get("/")
async def inicio():
    return {"mensagem": "API Sinaliza Libras funcionando!"}


app.include_router(usuarios.router)
app.include_router(recursos.router)
app.include_router(categorias.router)
app.include_router(legislacoes.router)
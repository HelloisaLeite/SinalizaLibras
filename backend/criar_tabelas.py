import asyncio
from database import engine, Base
import models


async def criar_tabelas():
    try:
        async with engine.begin() as conexao:
            await conexao.run_sync(Base.metadata.create_all)

        print("Tabelas criadas com sucesso!")

    finally:
        await engine.dispose()


asyncio.run(criar_tabelas())
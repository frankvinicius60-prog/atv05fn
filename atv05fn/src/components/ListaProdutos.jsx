import { formatarPreco, produtos } from '../produtos'

export default function ListaProdutos({ onAdicionar, recemAdicionado }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-xl font-bold">Produtos</h2>
      <ul className="space-y-2">
        {produtos.map((p) => {
          const adicionado = recemAdicionado === p.id
          return (
            <li key={p.id} className="flex items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-sm">
              <div>
                <p className="font-semibold">{p.nome}</p>
                <p className="text-sm text-ink/70">{formatarPreco(p.preco)}</p>
              </div>
              <button
                type="button"
                onClick={() => onAdicionar(p)}
                aria-label={`Adicionar ${p.nome}`}
                className={`w-32 rounded-lg px-4 py-2 font-semibold text-white transition focus-visible:ring-4 focus-visible:ring-ink/30 ${
                  adicionado ? 'bg-moss' : 'bg-ink hover:bg-ink/85'
                }`}
              >
                {adicionado ? 'Adicionado ✓' : 'Adicionar'}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

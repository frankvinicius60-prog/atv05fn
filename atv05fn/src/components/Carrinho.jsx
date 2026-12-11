import { formatarPreco } from '../produtos'

export default function Carrinho({ itens, total, onRemover }) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-xl font-bold">Carrinho</h2>

      {itens.length === 0 ? (
        <p className="rounded-2xl border-2 border-dashed border-ink/30 bg-white p-6 text-center text-ink/70">
          Seu carrinho está vazio.
        </p>
      ) : (
        <ul className="space-y-2">
          {itens.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 rounded-xl bg-white p-4 shadow-sm">
              <div>
                <p className="font-semibold">{item.nome}</p>
                <p className="text-sm text-ink/70">
                  {item.quantidade} × {formatarPreco(item.preco)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRemover(item.id)}
                aria-label={`Remover ${item.nome}`}
                className="rounded-lg px-3 py-1 text-sm font-semibold text-signal hover:bg-signal/10 focus-visible:ring-4 focus-visible:ring-signal/30"
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-right text-xl font-bold">
        Total: <span data-testid="total">{formatarPreco(total)}</span>
      </p>
    </section>
  )
}

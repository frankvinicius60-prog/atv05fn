import { useEffect, useState } from 'react'
import Contador from './components/Contador'
import ListaProdutos from './components/ListaProdutos'
import Carrinho from './components/Carrinho'
import Checkout from './components/Checkout'

export default function App() {
  const [carrinho, setCarrinho] = useState([])
  const [recemAdicionado, setRecemAdicionado] = useState(null)

  // Feedback visual: o botão fica verde por 1,2s depois de adicionar. O cleanup cancela o timer.
  useEffect(() => {
    if (recemAdicionado === null) return
    const id = setTimeout(() => setRecemAdicionado(null), 1200)
    return () => clearTimeout(id)
  }, [recemAdicionado])

  function adicionar(produto) {
    // nunca faço carrinho.push(): crio um array novo com o spread
    setCarrinho((atual) => {
      const existente = atual.find((i) => i.id === produto.id)
      if (existente) {
        return atual.map((i) => (i.id === produto.id ? { ...i, quantidade: i.quantidade + 1 } : i))
      }
      return [...atual, { ...produto, quantidade: 1 }]
    })
    setRecemAdicionado(produto.id)
  }

  function remover(id) {
    setCarrinho((atual) => atual.filter((i) => i.id !== id))
  }

  const total = carrinho.reduce((soma, i) => soma + i.preco * i.quantidade, 0)

  return (
    <div className="min-h-screen bg-mist font-sans text-ink">
      <main className="mx-auto max-w-xl px-5 py-10">
        <h1 className="mb-8 font-display text-4xl font-bold tracking-tight">Carrinho de Compras</h1>
        <Contador />
        <ListaProdutos onAdicionar={adicionar} recemAdicionado={recemAdicionado} />
        <Carrinho itens={carrinho} total={total} onRemover={remover} />
        <Checkout temItens={carrinho.length > 0} onFinalizar={() => setCarrinho([])} />
      </main>
    </div>
  )
}

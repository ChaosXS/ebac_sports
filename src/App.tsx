import { useState } from 'react'
import { useSelector } from 'react-redux'

import Header from './components/Header'
import Produtos from './containers/Produtos'
import { GlobalStyle } from './styles'

// Importação dos hooks e tipos do Redux
import { useGetProdutosQuery } from './services/api'
import { RootReducer } from './store'

export type Produto = {
  id: number
  nome: string
  preco: number
  imagem: string
}

function App() {
  // 1. Substitui o fetch manual e o useEffect pelo hook do RTK Query [2]
  const { data: produtos, isLoading } = useGetProdutosQuery()

  // 2. Substitui o useState do carrinho pelo useSelector para ler o estado global [1, 2]
  const itensNoCarrinho = useSelector(
    (state: RootReducer) => state.carrinho.itens
  )

  // Mantendo favoritos como estado local (ou você pode criar um slice para ele depois)
  const [favoritos, setFavoritos] = useState<Produto[]>([])

  function favoritar(produto: Produto) {
    if (favoritos.find((p) => p.id === produto.id)) {
      const favoritosSemProduto = favoritos.filter((p) => p.id !== produto.id)
      setFavoritos(favoritosSemProduto)
    } else {
      setFavoritos([...favoritos, produto])
    }
  }

  // Exibe mensagem de carregamento enquanto a API responde [2]
  if (isLoading) return <h2>Carregando...</h2>

  return (
    <>
      <GlobalStyle />
      <div className="container">
        <Header favoritos={favoritos} itensNoCarrinho={itensNoCarrinho} />
        <Produtos
          produtos={produtos || []}
          favoritos={favoritos}
          favoritar={favoritar}
        />
      </div>
    </>
  )
}

export default App

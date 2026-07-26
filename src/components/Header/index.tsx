import { Produto } from '../../App'
import * as S from './styles'

// Importamos a função para formatar o preço, que geralmente está no componente de Produto
import { paraReal } from '../Produto'

type Props = {
  favoritos: Produto[]
  itensNoCarrinho: Produto[]
}

const Header = ({ favoritos, itensNoCarrinho }: Props) => {
  // Calculamos o valor total somando o preço de cada item no carrinho
  const valorTotal = itensNoCarrinho.reduce((acc, item) => {
    return acc + item.preco
  }, 0)

  return (
    <S.Header>
      <h1>EBAC Sports</h1>
      <div>
        <span>{favoritos.length} favoritos</span>
        <img src="https://path-to-icon.png" />
        {/* Aqui exibimos a quantidade de itens e o valor total vindos do Redux */}
        <span>
          {itensNoCarrinho.length} itens, valor total: {paraReal(valorTotal)}
        </span>
      </div>
    </S.Header>
  )
}

export default Header
import Banner from "../componentes/Banner";
import NavBar from "../componentes/Navbar";
import './styles.css'

const Servicos = () => {
    return(
        <div>
            <Banner/>
            <NavBar/>
           <p className="servicos">Em nossa empresa de chocolates, oferecemos uma linha completa de produtos e serviços pensados para encantar nossos clientes em cada detalhe. Trabalhamos com chocolates artesanais de alta qualidade, incluindo trufas, bombons, barras especiais e kits personalizados para datas comemorativas como Páscoa, Dia dos Namorados e Natal. Também criamos lembrancinhas sob encomenda para casamentos, aniversários, eventos corporativos e outras celebrações. Para tornar a experiência ainda mais especial, oferecemos opções de personalização de embalagens e mensagens, além de atendimento por encomenda e entrega em domicílio. Nosso compromisso é transformar cada momento em algo doce, único e memorável.</p>
        </div>
    )
}

export default Servicos
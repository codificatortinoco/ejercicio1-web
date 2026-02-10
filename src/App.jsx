import './App.css'
import { Card } from './components/Banner/Banner'

const App = () => {

  return (
    <>
    <Card subtitle="Descubre las maravillas de la naturaleza en este viaje inolvidable." title="Aventura Natural" button="Explorar" image="https://picsum.photos/id/1018/360/200"></Card>
    <Card subtitle="La tecnología avanza a pasos agigantados, no te quedes atrás." title="Innovación Tech" button="Leer más" image="https://picsum.photos/id/1021/360/200"></Card>
    <Card subtitle="El arte urbano transforma las ciudades en museos al aire libre." title="Cultura Urbana" button="Ver galería" image="https://picsum.photos/id/103/360/200"></Card>
    <Card subtitle="Disfruta de los mejores sabores culinarios de la región." title="Gastronomía" button="Reservar" image="https://picsum.photos/id/1060/360/200"></Card>
    <Card subtitle="Relájate y encuentra tu paz interior con nuestras sesiones." title="Bienestar" button="Comenzar" image="https://picsum.photos/id/1067/360/200"></Card>
    </>
  )
}

export default App

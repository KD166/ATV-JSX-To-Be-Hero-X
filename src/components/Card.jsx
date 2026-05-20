function Card() {
  const name = "X"
  const poder = "Mudar a realidade"
  const rank = "1"
  const empresa = "Desconhecido"

  return (
    <div className='div'>

    <h1> {name}</h1>

    <img src='https://i.ibb.co/BKgmm6Wz/ezgif-com-webp-to-png-converter.png' alt='foto do usuario'/>
    <p>Poder: {poder}</p>
    <p>Rank: {rank}</p>
    <p>Empresa: {empresa}</p>


   </div>
    
  );
}

export default Card;


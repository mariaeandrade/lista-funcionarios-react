import styles from "./Funcionario.module.css";

function CardFuncionario({ 
  nome = "Funcionário", 
  cargo = "Não Informado",  
  dataAdmissao = "",
  foto = "https://via.placeholder.com/150" 
}) {
  return (
    <div className={styles.card}>
      <img className={styles["card-image"]} src={foto} alt={nome} />
      <h2 className={styles["card-title"]}>{nome}</h2>
      <p className={styles["card-text"]}><h2>Cargo:</h2> {cargo}</p>
      <p className={styles["card-text"]}><h2>Admissão:</h2> {dataAdmissao}</p>
    </div>
  );
}

export default CardFuncionario;
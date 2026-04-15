import styles from './BtnContainer.module.css'

const BtnContainer = ({onButtonClick}) => {

    const btnNames = ['C','X', '(', ')', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '/', '=']
    return (
        <div className={styles['buttons-container']}>
            {btnNames.map((btn) => <button className={styles.button} onClick = { () => onButtonClick(btn) }>{btn}</button>)}
        </div>
    )
}

export default BtnContainer;
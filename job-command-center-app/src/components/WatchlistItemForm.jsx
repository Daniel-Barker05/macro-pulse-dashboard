import styles from './WatchlistItemForm.module.css'

export default function WatchlistItemForm({ onAdd }) {
  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input type="text" placeholder="Add symbol..." className={styles.input} />
      <button type="submit" className={styles.button}>Add</button>
    </form>
  )
}

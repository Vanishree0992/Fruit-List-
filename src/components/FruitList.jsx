import React from 'react'

const fruits = [
  { id: 'apple', name: 'Apple', emoji: '🍎' },
  { id: 'banana', name: 'Banana', emoji: '🍌' },
  { id: 'cherry', name: 'Cherry', emoji: '🍒' },
  { id: 'grape', name: 'Grape', emoji: '🍇' },
  { id: 'orange', name: 'Orange', emoji: '🍊' },
  { id: 'pear', name: 'Pear', emoji: '🍐' },
]

export default function FruitList() {
  return (
    <section className="fruit-list" aria-label="Fruit list">
      <h2 className="sr-only">Fruits</h2>
      <ul className="list">
        {fruits.map((fruit, idx) => (
          <React.Fragment key={fruit.id}>
            <li className="list-item">
              <span className="emoji" aria-hidden>{fruit.emoji}</span>
              <span className="name">{fruit.name}</span>
            </li>

            {}
            <li className="caption" aria-hidden>
              <small>Unique key: <code>{fruit.id}</code></small>
            </li>
          </React.Fragment>
        ))}
      </ul>
    </section>
  )
}

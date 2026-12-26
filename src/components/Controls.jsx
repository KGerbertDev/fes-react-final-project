import React from 'react';

const Controls = ({ showing, sort, onSort }) => {
  return (
<div className="controls">
  <p id="resultsInfo" className="resultsInfo"><span>Showing: </span>{showing}</p>
  <div>
    <label for="sortSelect">Sort:</label>
    <select id="sortSelect" value={sort} onChange={(event) => onSort(event.target.value)}>
      <option value="default">Default</option>
      <option value="a-z">A - Z</option>
      <option value="z-a">Z - A</option>
      <option value="newest">Newest</option>
      <option value="oldest">Oldest</option>
    </select>
  </div>
</div>
  )
}

export default Controls;
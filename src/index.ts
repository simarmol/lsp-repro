import { groupBy } from 'lodash';

const data = [
  { name: 'Alice', age: 30 },
  { name: 'Bob', age: 25 },
  { name: 'Charlie', age: 30 },
];

const grouped = groupBy(data, 'age');
console.log(grouped);

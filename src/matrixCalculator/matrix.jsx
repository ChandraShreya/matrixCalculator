import React, { useState } from 'react';
import "../../src/matrixCalculator/matrix.css"


const Matrix = () => {
  const [rows, setRows] = useState(0);
  const [cols, setCols] = useState(0);
  const [matrixSum, setMatrixSum] = useState([]);
  const [matrixMult, setMatrixMult] = useState([]);
  const [matrixAddResult, setMatrixAddResult] = useState([]);
  const [error, setError] = useState('');

  const handleMatrix = () => {
    const r = parseInt(rows);
    const c = parseInt(cols);

    if (isNaN(r) || isNaN(c) || r <= 0 || c <= 0) {
      setError('Please enter valid positive numbers for rows and columns.');
      return;
    }

    setError('');
    setMatrixAddResult([]); 

    
    const newMatrixSum = [];
    for (let i = 0; i < r; i++) {
      const row = [];
      for (let j = 0; j < c; j++) {
        row.push(i + j);
      }
      newMatrixSum.push(row);
    }
    setMatrixSum(newMatrixSum);

    
    const newMatrixMult = [];
    for (let i = 0; i < r; i++) {
      const row = [];
      for (let j = 0; j < c; j++) {
        row.push(i * j);
      }
      newMatrixMult.push(row);
    }
    setMatrixMult(newMatrixMult);
  };

  const addMatrices = () => {
    if (matrixSum.length === 0 || matrixMult.length === 0) return;

    
    const addedMatrix = [];
    for (let i = 0; i < matrixSum.length; i++) {
      const row = [];
      for (let j = 0; j < matrixSum[0].length; j++) {
        row.push(matrixSum[i][j] + matrixMult[i][j]);
      }
      addedMatrix.push(row);
    }
    setMatrixAddResult(addedMatrix);
  };

  const TableComponent = ({ data, title }) => (
    <div className="table-container">
      <h3>{title}</h3>
      <table border="1">
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={`${i}-${j}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="matrix-generator">
      <h1 style={{ textAlign: "center" }}>Matrix Table Generator</h1>

      
      <table style={{margin:"20px auto"}}>
        <tbody>
          <tr>
            <td >Rows</td>
            <td>
              <input
                type="number"
                value={rows}
                onChange={(e) => setRows(e.target.value)}
                min="1"
              />
            </td>
          </tr>

          <tr>
            <td>Columns</td>
            <td>
              <input
                type="number"
                value={cols}
                onChange={(e) => setCols(e.target.value)}
                min="1"
              />
            </td>
          </tr>

          <tr>
            <td>
              <button onClick={handleMatrix}>Generate</button>
            </td>
          </tr>
        </tbody>
      </table>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      
      <table  style={{ margin: "20px auto" }}>
        <tbody>
          <tr>
            {matrixSum.length > 0 && (
              <td>
                <TableComponent
                  data={matrixSum}
                  title="Matrix 1 (i + j)"
                />
              </td>
            )}

            {matrixMult.length > 0 && (
              <td>
                <TableComponent
                  data={matrixMult}
                  title="Matrix 2 (i x j)"
                />
              </td>
            )}
          </tr>
        </tbody>
      </table>

      
      {matrixSum.length > 0 && matrixMult.length > 0 && (
        <div style={{ textAlign: "center", margin: "20px" }}>
          <button onClick={addMatrices}>Add</button>
        </div>
      )}

      
      {matrixAddResult.length > 0 && (
        <table  style={{ margin: "20px auto" }}>
          <tbody>
            <tr>
              <td>
                <TableComponent
                  data={matrixAddResult}
                  title="Matrix 3 (Matrix 1 + Matrix 2)"
                />
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );

};

export default Matrix;

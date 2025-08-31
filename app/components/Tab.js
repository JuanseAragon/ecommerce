"use client"
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';

export default function TabComponent({ product }) {
  return (
    <Tabs
      defaultActiveKey="profile"
      id="uncontrolled-tab-example"
      className="mb-3"
    >
        <Tab eventKey="Ingredientes" title="Ingredientes">
            <div className="d-flex flex-wrap gap-2 mt-2">
                {product.ingredientes.map((ingrediente, i) => (
                <span key={i} className="badge rounded-pill text-bg-light border px-3 py-2">
                    {ingrediente}
                </span>
                ))}
            </div>
        </Tab>
      <Tab eventKey="Valor nutricional" title="Valor nutricional">
        <div className="table-responsive">
            <table className="table table-hover table-bordered text-center align-middle shadow-sm rounded">
                <thead className="table-primary">
                <tr>
                    <th scope="col">Porción (100 g)</th>
                    <th scope="col">kcal</th>
                    <th scope="col">Proteína</th>
                    <th scope="col">Carbs</th>
                    <th scope="col">Grasas</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td className="fw-semibold">Promedio por vianda</td>
                    <td>{product.nutrition.kcal}</td>
                    <td>{product.nutrition.protein}</td>
                    <td>{product.nutrition.carbs}</td>
                    <td>{product.nutrition.fat}</td>
                </tr>
                </tbody>
            </table>
        </div>

      </Tab>
    </Tabs>
  );
}

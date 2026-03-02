import { boardData } from "../data/GovernerData";

export default function BoardsTable() {
  return (
   
    <div className="rounded-md bg-sky-50 h-full">
  <div className="h-full overflow-y-auto overflow-hidden">
    <table className="min-w-full text-lg">
      <thead className="bg-sky-200 text-lg sticky top-0 border ">
        <tr>
          <th className="border-3 border-sky-600 px-4 py-3">Name of Board</th>
          <th className="border-3 border border-sky-600 px-4 py-3">Address</th>
        </tr>
      </thead>
      <tbody>
        {boardData.map((item, index) => (
          <tr
            key={item.id}
            className={index % 2 === 0 ? "bg-white" : "bg-sky-100"}
          >
            <td className="border px-4 py-2">{item.NameofBoard}</td>
            <td className="border px-4 py-2">
              <span>{item.address}</span>
              <br />
              <span className="text-md">{item.phone}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

    
  );
}

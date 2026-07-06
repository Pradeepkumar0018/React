function Table() {
  return (
    <div>
      <h1>Favorite Cricket Players</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Country</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Virat Kohli</td>
            <td>India</td>
            <td>Batsman</td>
          </tr>

          <tr>
            <td>Rohit Sharma</td>
            <td>India</td>
            <td>Batsman</td>
          </tr>

          <tr>
            <td>Jasprit Bumrah</td>
            <td>India</td>
            <td>Bowler</td>
          </tr>
        </tbody>
      </table>

      <hr />
    </div>
  );
}

export default Table;
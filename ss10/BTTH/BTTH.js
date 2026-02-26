let squads = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },

  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },

  { id: 3, name: "Le Van C", goals: 0, position: "DF" },

  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },

  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];
let choice;
/**
 * Hàm hiển thị danh sách cầu thủ
 * @param {*} squads Mảng chứa danh sách cầu thủ
 * @author Đẹp trai
 */
const renderData = (squads) => {
  squads.forEach((squad) => {
    console.log(
      `Mã [${squad.id}] - [${squad.name}] ([${squad.position}]): [${squad.goals}]`,
    );
  });
};

const addPlayer = (squads, player) => {
  squads.push(player);
};

const findPlayer = (squads, id) => {
  const player = squads.find((player) => player.id === id);
  return player;
};

const updateGoal = (squads, id) => {
  // TÌm kiếm vị trí phần tử của mảng
  const playerIndex = squads.findIndex((p) => p.id === id);
  if (playerIndex !== -1) {
    const goals = +prompt("Nhập số bàn thắng mới");
    squads[playerIndex].goals = goals;
    alert("Cập nhập thành công");
  }
};

const deletePlayer = (squads, id) => {
  const playerIndex = squads.findIndex((p) => p.id === id);
  if (playerIndex !== -1) {
    squads.splice(playerIndex, 1);
    alert("Xóa phần tử thành công");
  } else alert("Không tìm thấy cầu thủ");
};

do {
  choice = +prompt(`
--- FOOTBALL MANAGER PRO ---

1. Xem đội hình

2. Thêm cầu thủ

3. Tìm kiếm (theo ID)

4. Cập nhật bàn thắng

5. Xóa cầu thủ (Chuyển nhượng)

0. Thoát
        `);

  switch (choice) {
    case 1:
      console.log("Danh sách cầu thủ");
      renderData(squads);
      break;
    case 2:
      // Lấy thông tin dữ liệu
      const name = prompt("Nhập tên cầu thủ");
      const goals = +prompt("Nhập bàn thắng ");
      const position = prompt("Nhập tên vị trí");
      const id = squads.length + 1;
      // Gom tất cả thông tin thành 1 đối tượng
      const newPlayer = {
        id,
        name,
        position,
        goals,
      };

      addPlayer(squads, newPlayer);
      break;
    case 3:
      let find = +prompt("Nhập id càu thủ");
      const resultFind = findPlayer(squads, find);
      if (resultFind)
        console.log(
          `Mã [${resultFind.id}] - [${resultFind.name}] ([${resultFind.position}]): [${resultFind.goals}]`,
        );
      else alert("Không tìm thấy");
      break;
    case 4:
      const playerID = +prompt("Nhập id cần tìm");
      updateGoal(squads, playerID);
      break;
    case 5:
      const inputId = +prompt("Nhập id càu thủ");
      deletePlayer(squads, inputId);
      break;
    case 0:
      alert("Tạm biệt bạn nhỏ");
      break;

    default:
      alert("Lựa chọn không hợp lệ");
      break;
  }
} while (choice !== 0);

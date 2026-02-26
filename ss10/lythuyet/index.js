// khai báo đối tượng
// const object_name ={}
const user = {
  name: "ngô bá khá",
  age: 25,
  isMerried: true,
  email: "nav@gmail.com",
};
// 2. thao tác đọc
// 2.1 truy cập thông qua ký tự "."
console.log("user name ", user.name);
console.log("address ", user.address);

// 2.2 truy cập thông qua ["key"]
console.log("user name ", user["name"]);

// 2.3 thao tác đọc tất cả thông tin trong một đối tượng
for (const key in user) {
  console.log("key", key);
}
// console.log("key": key));
console.log("key-value", keys, user[key]);

// 2.4 lấy ra danh sách các keys của đối tượng (trả về một mảng các key)
console.log("danh sách key", Object.keys(user));
console.log("danh sách value", Object.keys(user));
console.log("danh sách key", Object.keys(user));

console.log("sau khi thêm", user);

//3. thêm key
user.newname = "khá bảnh";
console.log("user sau khi thêm", user);

// 4.cập nhật đối tượng
user.age = 30;
console.log("user sau khi thêm", user);

// 5.

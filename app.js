let boxs = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turn0 = true; //playerX //PlayerY

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turn0 = true;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxs.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      //player O
      box.innerText = "O";
      turn0 = false;
    } else {
      //player X
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    checkWinner();
  });
});
// for diabling the other boxes when winner wins game
const disableBoxes = () => {
  for (let box of boxs) {
    box.disabled = true;
  }
};
//enable the boxes for new game
const enableBoxes = () => {
  for (let box of boxs) {
    box.disabled = false;
    box.innerText = "";
  }
};
const showWinner = (winner) => {
  msg.innerText = `congratulation , Winner is  ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};
const checkWinner = () => {
  for (let pattern of winPatterns) {
    console.log(
      boxs[pattern[0]].innerText,
      boxs[pattern[1]].innerText,
      boxs[pattern[2]].innerText
    );
    let post1val = boxs[pattern[0]].innerText;
    let post2val = boxs[pattern[1]].innerText;
    let post3val = boxs[pattern[2]].innerText;

    if (post1val != "" && post2val != "" && post3val != "") {
      if (post1val === post2val && post2val === post3val) {
        showWinner(post1val);
      }
    }
  }
};
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

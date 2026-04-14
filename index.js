// 封装两个DOM查询的方法
function $(selector){
    return document.querySelector(selector);
}
function $$(selector){
    return document.querySelectorAll(selector);
}
var chessboard = $('.chessboard'); // 获取棋盘的 table
var isGameOver = false; // 游戏是否结束
var whichOne = 'white'; // 一开始是黑色的棋子
var chessArr = []; //  存储所有的棋子信息
// 初始化棋盘方法
function initChessboard(){
    // 绘制棋盘格子，并且把下标放入每一个格子
    var tableContent = ""
    for(var i = 0; i < 14; i++){
        // 循环生成行
        var row = '<tr>'
        // 循环生成列
        for(var j = 0; j < 14; j++){
            row += `<td data-row='${i}' data-line='${j}'></td>`
        }
        row +='</tr>'
        tableContent += row
    }
    chessboard.innerHTML = tableContent
}
var tableContent = ""
// 绑定点击事件
function bindEvent(){
    chessboard.onclick = function(e){
        // 可以知道用户点击的是哪一个td
        if(!isGameOver){
            //游戏没有结束，继续落子
            var temp = Object.assign({}, e.target.dataset)//获取用户的td信息
            if(e.target.nodeName === 'TD'){
                // 我们首先计算出每个格子的边长
                var tdw = chessboard.clientWidth * 0.92 / 14
                // 确认用户落在在棋盘四个角哪一个角
                var positionX = e.offsetX > tdw / 2
                var positionY = e.offsetY > tdw / 2
                // 组装棋子信息
                var chessPoint = {
                    x : positionX ? parseInt(temp.line) + 1 : parseInt(temp.line),
                    y : positionY ? parseInt(temp.row) + 1 : parseInt(temp.row),
                    c : whichOne
                }
                // 绘制棋子
                chessMove(chessPoint)
            }
        }
        else{
            //游戏结束，是否重新开始
            if(window.confirm('是否重新开始游戏')){
                // 初始化操作
                chessArr = [] //重置棋盘数组
                initChessboard() //重新绘制棋盘
                isGameOver = false
            }
        }
    }
}
// 绘制棋子，接收一个参数其中信息的对象
function chessMove(chessPoint){
    // 判断该位置是否存在棋子，如果存在则不需要绘制
    if(exist(chessPoint) && !isGameOver){
        // 进入此判断，说明该位置可以绘制，并且游戏没有结束
        chessArr.push(chessPoint) //将该棋子信息推入到数组
        // 生成棋子，生成div将div放进对应的td里
        var newChess = `<div class="chess ${chessPoint.c}" data-row="${chessPoint.y}" data-line="${chessPoint.x}"></div>`
        // 根据不同的落子位置，调整棋子
        if(chessPoint.x < 14 && chessPoint.y < 14){
            var tdPos = $(`td[data-row='${chessPoint.y}'][data-line='${chessPoint.x}']`);
            tdPos.innerHTML += newChess;
        }
        // x等于14说明最右侧的线
        if(chessPoint.x === 14 && chessPoint.y < 14){
            var tdPos = $(`td[data-row='${chessPoint.y}'][data-line='13']`);
            tdPos.innerHTML += newChess;
            tdPos.lastChild.style.left = '50%';
        }
        // y等于14说明最下侧的线
        if(chessPoint.x < 14 && chessPoint.y === 14){
            var tdPos = $(`td[data-row='13'][data-line='${chessPoint.x}']`);
            tdPos.innerHTML += newChess;
            tdPos.lastChild.style.top = '50%';
        }
         // x,y都等于14说明最右下侧的线
        if(chessPoint.x === 14 && chessPoint.y === 14){
            var tdPos = $(`td[data-row='13'][data-line='13']`);
            tdPos.innerHTML += newChess;
            tdPos.lastChild.style.top = '50%';
            tdPos.lastChild.style.left = '50%';
        }
        // 切换棋子颜色
        whichOne = whichOne === 'white' ? 'black' : 'white'
    }
    // 判断游戏是否结束
    check()
}
// 判断该棋子是否已经存在
function exist(chessPoint){
    var result = chessArr.find(function(item){
        return item.x === chessPoint.x && item.y === chessPoint.y;
    })
    return result === undefined ? true : false;
}
 // 判断游戏是否结束
function check(){
    // 遍历数组里每一个棋子 分为4种情况
    // 1.横着 2.竖着 3.斜着（两种）
    for (var i = 0; i < chessArr.length; i++){
        var curChess = chessArr[i];
        var chess2 , chess3 , chess4 , chess5
        // 判断横着是否有五个一样的棋子
        chess2 = chessArr.find(function(item){
            return curChess.x === item.x + 1 && curChess.y === item.y && curChess.c === item.c
        })
        chess3 = chessArr.find(function(item){
            return curChess.x === item.x + 2 && curChess.y === item.y && curChess.c === item.c
        })
        chess4 = chessArr.find(function(item){
            return curChess.x === item.x + 3 && curChess.y === item.y && curChess.c === item.c
        })
        chess5 = chessArr.find(function(item){
            return curChess.x === item.x + 4 && curChess.y === item.y && curChess.c === item.c
        })
        if(chess2 && chess3 && chess4 && chess5){
            // 进入该判断说明游戏结束
            end(curChess , chess2 , chess3 , chess4 , chess5)
        }
        // 判断竖着是否有五个一样的棋子
        chess2 = chessArr.find(function(item){
            return curChess.x === item.x && curChess.y === item.y + 1 && curChess.c === item.c;
        })
        chess3 = chessArr.find(function(item){
            return curChess.x === item.x && curChess.y === item.y + 2 && curChess.c === item.c;
        })
        chess4 = chessArr.find(function(item){
            return curChess.x === item.x && curChess.y === item.y + 3 && curChess.c === item.c;
        })
        chess5 = chessArr.find(function(item){
            return curChess.x === item.x && curChess.y === item.y + 4 && curChess.c === item.c;
        })
        if(chess2 && chess3 && chess4 && chess5){
            // 进入此 if，说明游戏结束
            end(curChess, chess2, chess3, chess4, chess5);
        }

        // 判断正斜着是否有五个一样的棋子
        chess2 = chessArr.find(function(item){
            return curChess.x === item.x + 1 && curChess.y === item.y + 1&& curChess.c === item.c;
        })
        chess3 = chessArr.find(function(item){
            return curChess.x === item.x + 2 && curChess.y === item.y + 2 && curChess.c === item.c;
        })
        chess4 = chessArr.find(function(item){
            return curChess.x === item.x + 3 && curChess.y === item.y + 3 && curChess.c === item.c;
        })
        chess5 = chessArr.find(function(item){
            return curChess.x === item.x + 4 && curChess.y === item.y + 4 && curChess.c === item.c;
        })
        if(chess2 && chess3 && chess4 && chess5){
            // 进入此 if，说明游戏结束
            end(curChess, chess2, chess3, chess4, chess5);
        }

        // 判断反斜着是否有五个一样的棋子
        chess2 = chessArr.find(function(item){
            return curChess.x === item.x - 1 && curChess.y === item.y + 1&& curChess.c === item.c;
        })
        chess3 = chessArr.find(function(item){
            return curChess.x === item.x - 2 && curChess.y === item.y + 2 && curChess.c === item.c;
        })
        chess4 = chessArr.find(function(item){
            return curChess.x === item.x - 3 && curChess.y === item.y + 3 && curChess.c === item.c;
        })
        chess5 = chessArr.find(function(item){
            return curChess.x === item.x - 4 && curChess.y === item.y + 4 && curChess.c === item.c;
        })
        if(chess2 && chess3 && chess4 && chess5){
            // 进入此 if，说明游戏结束
            end(curChess, chess2, chess3, chess4, chess5);
        }
    }
}
// 游戏结束
function end(){
    if(!isGameOver){
        isGameOver = true; // 代表游戏结束
        // 1. 把所有的棋子标记出来
        for(var i=0;i<chessArr.length;i++){
            $(`div[data-row='${chessArr[i].y}'][data-line='${chessArr[i].x}']`).innerHTML = i + 1;
        }
        // 2. 把获胜的棋子加上一个红色阴影
        for(var i=0;i<arguments.length;i++){
            $(`div[data-row='${arguments[i].y}'][data-line='${arguments[i].x}']`).classList.add('win');
        }
    }
}
// 主入口
function main(){
    // 1.初始化棋盘
    initChessboard()
    // 2.绑定对应的事件
    bindEvent()
}
main()
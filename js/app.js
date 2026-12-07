
// Firebaseの機能を読み込む
import {
    auth,
    db,
    onAuthStateChanged,
    signInAnonymously,
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp,
    query,
    orderBy
} from "./firebase.js";


// HTMLの要素を取得する
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const incompleteCount = document.getElementById("incomplete-count");


// ログイン中のユーザーを保存する変数
let currentUser = null;


// タスクの件数を更新する
function updateCounts() {

    const tasks = taskList.querySelectorAll(".task-item");

    const completedTasks =
        taskList.querySelectorAll(".task-item.is-completed");

    const total = tasks.length;
    const completed = completedTasks.length;
    const incomplete = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    incompleteCount.textContent = incomplete;
}


// タスクを画面に表示する
function renderTask(taskId, task) {

    const taskItem = document.createElement("li");

    taskItem.className = task.completed
        ? "task-item is-completed"
        : "task-item";


    // タスク名
    const taskContent = document.createElement("div");
    taskContent.className = "task-content";

    const name = document.createElement("span");
    name.className = "task-name";
    name.textContent = task.taskName;

    // 完了状態
    const status = document.createElement("span");

    status.className = task.completed
        ? "status completed"
        : "status incomplete";

    status.textContent = task.completed ? "完了" : "未完了";

    taskContent.appendChild(name);
    taskContent.appendChild(status);


    // 操作ボタン
    const taskActions = document.createElement("div");
    taskActions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.className = "complete-button";

    completeButton.textContent = task.completed
        ? "未完了に戻す"
        : "完了にする";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "削除";


    // 完了ボタンの処理
    completeButton.addEventListener("click", async function() {

        try {

            await updateDoc(
                doc(db, "users", currentUser.uid, "tasks", taskId),
                {
                    completed: !task.completed
                }
            );

            await loadTasks();

        } catch (error) {

            console.error("更新に失敗しました", error);
            alert("タスクの更新に失敗しました。");

        }

    });


    // 削除ボタンの処理
    deleteButton.addEventListener("click", async function() {

        const result = confirm("このタスクを削除しますか？");

        if (!result) {
            return;
        }

        try {

            await deleteDoc(
                doc(db, "users", currentUser.uid, "tasks", taskId)
            );

            await loadTasks();

        } catch (error) {

            console.error("削除に失敗しました", error);
            alert("タスクの削除に失敗しました。");

        }

    });


    taskActions.appendChild(completeButton);
    taskActions.appendChild(deleteButton);

    taskItem.appendChild(taskContent);
    taskItem.appendChild(taskActions);

    taskList.appendChild(taskItem);

}


// Firestoreからタスクを取得する
async function loadTasks() {

    if (!currentUser) {
        return;
    }

    try {

        const tasksRef = collection(
            db,
            "users",
            currentUser.uid,
            "tasks"
        );

        const tasksQuery = query(
            tasksRef,
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(tasksQuery);


        // 画面の一覧を一度空にする
        taskList.innerHTML = "";


        // タスクがない場合
        if (snapshot.empty) {

            const emptyMessage = document.createElement("li");

            emptyMessage.className = "empty-message";
            emptyMessage.textContent = "タスクはまだありません。";

            taskList.appendChild(emptyMessage);

        } else {

            // 取得したタスクを一つずつ表示
            snapshot.forEach(function(document) {

                renderTask(document.id, document.data());

            });

        }

        // 件数を更新
        updateCounts();

    } catch (error) {

        console.error("タスクの取得に失敗しました", error);
        alert("タスクの取得に失敗しました。");

    }

}


// タスク追加フォーム
taskForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    if (!currentUser) {
        alert("Firebaseの認証が完了していません。");
        return;
    }

    try {

        // Firestoreにタスクを保存
        await addDoc(
            collection(db, "users", currentUser.uid, "tasks"),
            {
                taskName: taskName,
                completed: false,
                createdAt: serverTimestamp()
            }
        );

        // 入力欄を空にする
        taskInput.value = "";

        // 最新のタスクを取得
        await loadTasks();

    } catch (error) {

        console.error("タスクの追加に失敗しました", error);
        alert("タスクの追加に失敗しました。");

    }

});


// Firebaseの認証状態を確認する
onAuthStateChanged(auth, async function(user) {

    if (user) {

        currentUser = user;

        console.log("Firebase認証成功！");
        console.log("ユーザーID:", user.uid);

        // 認証後にタスクを読み込む
        await loadTasks();

    } else {

        try {

            await signInAnonymously(auth);

        } catch (error) {

            console.error("匿名認証に失敗しました", error);
            alert("Firebaseの認証に失敗しました。");

        }

    }

});

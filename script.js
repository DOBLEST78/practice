// Получаем ссылку на DOM-элемент, куда будем выводить результат
const resultDiv = document.getElementById("result");

// === 1. Функция для GET-запроса (получение всех постов) ===
async function getAllPosts() {
    // Показываем индикатор загрузки
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Загрузка постов...</p>`;

    try {
        // ИСПРАВЛЕНО: typicode (с i), а не typecode (с e)
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");

        if (!res.ok) throw new Error(`HTTP ошибка! Статус: ${res.status}`);

        const posts = await res.json();

        let html = `<h3 class="text-xl font-bold mb-4">Найдено ${posts.length} постов (показываем первые 10)</h3>`;

        posts.slice(0, 10).forEach((post) => {
            html += `
                <div class="mb-6 p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                    <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
                    <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                    <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        userID: ${post.userId} • postID: ${post.id}
                    </div>
                </div>
            `;
        });

        resultDiv.innerHTML = html;

    } catch (err) {
        resultDiv.innerHTML = `
            <p class="text-red-600 font-medium">Ошибка: ${err.message}</p>
            <p class="text-sm text-gray-500 mt-2">Проверьте консоль (F12) для деталей</p>
        `;
        console.error(err);
    }
}

// === 2. Функция для POST-запроса ===
async function createPost() {
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Создание поста...</p>`;

    try {
        const newPost = {
            title: 'Мой новый пост из приложения',
            body: 'Этот пост был создан с помощью функции fetch и JavaScript.',
            userId: 1
        };

        // ИСПРАВЛЕНО: typicode (с i)
        const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPost)
        });

        if (!res.ok) throw new Error(`HTTP ошибка! Статус: ${res.status}`);

        const post = await res.json();

        resultDiv.innerHTML = `
            <div class="bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-700 text-green-700 dark:text-green-300 px-4 py-3 rounded-lg">
                <p class="font-bold">✓ Пост успешно создан!</p>
                <p><strong>Заголовок:</strong> ${post.title}</p>
                <p><strong>Текст:</strong> ${post.body}</p>
                <p><strong>ID (присвоен сервером):</strong> ${post.id}</p>
                <p class="text-sm mt-2">(На реальном сервере пост бы сохранился, тут это имитация)</p>
            </div>
        `;

    } catch (err) {
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка при создании: ${err.message}</p>`;
        console.error(err);
    }
}

// === 3. Функция для PUT-запроса ===
async function updatePost() {
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Обновление поста...</p>`;

    try {
        const updatedPost = {
            id: 1,
            title: 'Обновлённый заголовок',
            body: 'Этот пост был полностью обновлён через PUT-запрос.',
            userId: 1
        };

        // ИСПРАВЛЕНО: typicode (с i)
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedPost)
        });

        if (!res.ok) throw new Error(`HTTP ошибка! Статус: ${res.status}`);

        const post = await res.json();

        resultDiv.innerHTML = `
            <div class="bg-yellow-100 dark:bg-yellow-900 border border-yellow-400 dark:border-yellow-700 text-yellow-700 dark:text-yellow-300 px-4 py-3 rounded-lg">
                <p class="font-bold">🔄 Пост с ID = 1 обновлён!</p>
                <p><strong>Новый заголовок:</strong> ${post.title}</p>
                <p><strong>Новый текст:</strong> ${post.body}</p>
            </div>
        `;

    } catch (err) {
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка при обновлении: ${err.message}</p>`;
        console.error(err);
    }
}

// Навешиваем обработчики
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('getPostsBtn').addEventListener('click', getAllPosts);
    document.getElementById('createPostBtn').addEventListener('click', createPost);
    document.getElementById('updatePostBtn').addEventListener('click', updatePost);
});
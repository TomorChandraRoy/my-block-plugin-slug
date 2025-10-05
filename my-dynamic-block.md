// Correct way to print constants
// //echo 'BPTB_VERSION: ' . BPTB_VERSION . '<br>';  //BPTB_VERSION: 1.0.0

// echo 'BPTB_DIR_URL: ' . BPTB_DIR_URL . '<br>'; 
// // BPTB_DIR_URL: http://production.local/wp-content/plugins/my-dynamic-block/

// echo  'BPTB_DIR_PATH: ' . BPTB_DIR_PATH . '<br>'; 
// //BPTB_DIR_PATH: C:\Users\USER\Local Sites\production\app\public\wp-content\plugins\my-dynamic-block/


// class_exists('ClassName') → এটা চেক করে কোনো ক্লাস ডিফাইনড আছে কিনা।
// যদি ক্লাস থাকে, তাহলে true রিটার্ন করবে।
// যদি না থাকে, তাহলে false রিটার্ন করবে।
// !class_exists('ClassName') → এখানে ! মানে NOT (নেগেশন)
// মানে হচ্ছে যদি ক্লাসটি না থাকে তাহলে true দিবে, আর যদি ক্লাস আগে থেকেই থাকে তাহলে false দিবে।
// !class_exists মানে → এই ক্লাসটা না থাকলে কাজটা করো।


//class details

// 🔹 PHP Class কী?  Class হচ্ছে একটা Blueprint বা Design, যার উপর ভিত্তি করে Object তৈরি হয়। একটা Class এর মধ্যে থাকতে পারে:

// 1. Properties (variables) Class এর variable
// 2. Methods (functions) Class এর ভিতরের function
// 3. $this Keyword 👉 $this মানে হচ্ছে current object
// 4. Constructor (__construct) 👉 Special method → Object তৈরি হলে auto-run হয়।
// 5. Access Modifiers (Encapsulation) 👉 Property & Method কে কিভাবে access করা যাবে তা control করে।
👇
// .public → যেকোনো জায়গা থেকে access করা যাবে
// .protected → শুধু class আর child class থেকে access করা যাবে
// .private → শুধু class এর ভিতরে access করা যাবে

// 6. Inheritance 👉 একটা class অন্য class থেকে property & method নিতে পারে। (Child class → Parent class এর feature use করতে পারে)
// 7. Polymorphism 👉 এক method অনেকভাবে কাজ করতে পারে (method overriding)।
// 8. Namespaces 👉 বড় প্রজেক্টে এক নামে একাধিক class হলে conflict এড়াতে namespace ব্যবহার হয়।
//Namespace basically class/function/constant কে একটা package বা folder name এর মতো আলাদা করে রাখে।
// এতে একই নামে একাধিক class থাকলেও কোনো conflict হয় না।

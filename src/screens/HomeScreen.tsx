import React, { useState, useEffect } from "react";
import {
View,
Text,
TextInput,
TouchableOpacity,
FlatList,
StyleSheet
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Task = {
id: string;
title: string;
description: string;
createdAt: string;
deadline: string;
priority: string;
completed: boolean;
};

export default function HomeScreen() {

const [title, setTitle] = useState("");
const [description, setDescription] = useState("");

const [tasks, setTasks] = useState<Task[]>([]);

const [createdAt, setCreatedAt] = useState(new Date());
const [deadline, setDeadline] = useState(new Date());

const [showCreatedPicker, setShowCreatedPicker] = useState(false);
const [showDeadlinePicker, setShowDeadlinePicker] = useState(false);

const [priority, setPriority] = useState("Medium");

useEffect(() => {
loadTasks();
}, []);

const loadTasks = async () => {
const storedTasks = await AsyncStorage.getItem("tasks");

if (storedTasks) {
setTasks(JSON.parse(storedTasks));
}
};

useEffect(() => {
AsyncStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

const addTask = () => {

if (!title.trim()) return;

const newTask: Task = {
id: Date.now().toString(),
title,
description,
createdAt: createdAt.toISOString(),
deadline: deadline.toISOString(),
priority,
completed: false
};

setTasks([...tasks, newTask]);

setTitle("");
setDescription("");
};

const toggleComplete = (id: string) => {

setTasks(
tasks.map(task =>
task.id === id
? { ...task, completed: !task.completed }
: task
)
);
};

const deleteTask = (id: string) => {

setTasks(tasks.filter(task => task.id !== id));
};

const renderItem = ({ item }: { item: Task }) => {

const overdue =
new Date(item.deadline) < new Date() &&
!item.completed;

return (

<View style={styles.card}>

<TouchableOpacity
onPress={() => toggleComplete(item.id)}
>

<Text
style={[
styles.title,
item.completed && styles.completed,
overdue && styles.overdue
]}
>
{item.title}
</Text>

<Text>{item.description}</Text>

<Text>
Created: {new Date(item.createdAt).toLocaleString()}
</Text>

<Text>
Deadline: {new Date(item.deadline).toLocaleString()}
</Text>

<Text>
Priority: {item.priority}
</Text>

</TouchableOpacity>

<TouchableOpacity
onPress={() => deleteTask(item.id)}
style={styles.deleteBtn}
>
<Text style={{ color: "white" }}>
Delete
</Text>
</TouchableOpacity>

</View>
);
};

return (

<View style={styles.container}>

<Text style={styles.header}>
Task Planner
</Text>

<TextInput
placeholder="Task Title"
style={styles.input}
value={title}
onChangeText={setTitle}
/>

<TextInput
placeholder="Task Description"
style={styles.input}
value={description}
onChangeText={setDescription}
/>

<TouchableOpacity
style={styles.button}
onPress={() => setShowCreatedPicker(true)}
>
<Text style={styles.btnText}>
Pick Created Date
</Text>
</TouchableOpacity>

{showCreatedPicker && (

<DateTimePicker
value={createdAt}
mode="date"
onChange={(e, date) => {

if (date) {
setCreatedAt(date);
}

setShowCreatedPicker(false);
}}
/>
)}

<TouchableOpacity
style={styles.button}
onPress={() => setShowDeadlinePicker(true)}
>
<Text style={styles.btnText}>
Pick Deadline
</Text>
</TouchableOpacity>

{showDeadlinePicker && (

<DateTimePicker
value={deadline}
mode="date"
onChange={(e, date) => {

if (date) {
setDeadline(date);
}

setShowDeadlinePicker(false);
}}
/>
)}

<View style={styles.priorityRow}>

{["Low", "Medium", "High"].map(p => (

<TouchableOpacity
key={p}
style={[
styles.priorityBtn,
priority === p && styles.activePriority
]}
onPress={() => setPriority(p)}
>

<Text>{p}</Text>

</TouchableOpacity>

))}

</View>

<TouchableOpacity
style={styles.addBtn}
onPress={addTask}
>

<Text style={styles.btnText}>
Add Task
</Text>

</TouchableOpacity>

<FlatList
data={tasks}
renderItem={renderItem}
keyExtractor={item => item.id}
/>

</View>
);
}

const styles = StyleSheet.create({

container: {
flex: 1,
padding: 20,
backgroundColor: "#f5f6fa"
},

header: {
fontSize: 28,
fontWeight: "bold",
marginBottom: 20
},

input: {
backgroundColor: "white",
padding: 10,
marginBottom: 10,
borderRadius: 8
},

button: {
backgroundColor: "#6c5ce7",
padding: 12,
borderRadius: 8,
marginBottom: 10
},

addBtn: {
backgroundColor: "#00b894",
padding: 15,
borderRadius: 8,
marginBottom: 15
},

btnText: {
color: "white",
textAlign: "center"
},

priorityRow: {
flexDirection: "row",
justifyContent: "space-between",
marginBottom: 15
},

priorityBtn: {
backgroundColor: "#dfe6e9",
padding: 10,
borderRadius: 6,
width: "30%",
alignItems: "center"
},

activePriority: {
backgroundColor: "#74b9ff"
},

card: {
backgroundColor: "white",
padding: 15,
borderRadius: 10,
marginBottom: 12
},

title: {
fontSize: 18,
fontWeight: "bold"
},

completed: {
textDecorationLine: "line-through",
color: "gray"
},

overdue: {
color: "red"
},

deleteBtn: {
backgroundColor: "#ff7675",
padding: 6,
borderRadius: 6,
marginTop: 6
}

});
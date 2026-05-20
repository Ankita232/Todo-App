import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';

export default function Index() {

  const [task, setTask] = useState("");
  const [todo, setTodo] = useState([]);
  const [storeIndex, setStoreIndex] = useState(-1);

  const handleTaskChange = (text) => {
    setTask(text);
  };

  const addTask = () => {
    todo.push(task);
    setTodo([...todo]);
    setTask("");
  };

  const editTask = (index) => {
    setTask(todo[index]);
    setStoreIndex(index);
  };

  const deleteTask = (index) => {
    todo.splice(index, 1);
    setTodo([...todo]);
  };

  const updateTask = () => {
    todo[storeIndex] = task;
    setTodo([...todo]);
    setTask("");
    setStoreIndex(-1);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>Todo App</Text>

      <TextInput
        placeholder="Enter Task"
        value={task}
        onChangeText={handleTaskChange}
        style={styles.input}
      />
      {storeIndex ==-1 && <TouchableOpacity style={styles.addBtn} onPress={addTask}>
      <Text style={styles.btnText}>Add</Text>
      </TouchableOpacity>}
    {storeIndex !=-1 && <TouchableOpacity style={styles.updateBtn} onPress={updateTask}>
      <Text style={styles.btnText}>Update</Text>
      </TouchableOpacity>}

      <FlatList
        data={todo}
        renderItem={({ item, index }) => (
          <View style={styles.todoBox}>

            <Text style={styles.todoText}>
              {index} - {item}
            </Text>

            <View style={styles.btnContainer}>

              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => editTask(index)}
              >
                <Text style={styles.btnText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => deleteTask(index)}
              >
                <Text style={styles.btnText}>Delete</Text>
              </TouchableOpacity>

            </View>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },

  addBtn: {
    backgroundColor: 'green',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },

  updateBtn: {
    backgroundColor: 'orange',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },

  btnText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  todoBox: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 5,
    marginTop: 15,
  },

  todoText: {
    fontSize: 18,
    marginBottom: 10,
  },

  btnContainer: {
    flexDirection: 'row',
    gap: 10,
  },

  editBtn: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
  },

  deleteBtn: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
  },

});
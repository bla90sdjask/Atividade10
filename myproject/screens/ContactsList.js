// screens/ContactsList.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import api from "../api";

export default function ContactsList() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // Buscar contatos ao abrir a tela
  useEffect(() => {
    fetchContacts();
  }, []);

  // Função para buscar contatos
  const fetchContacts = async () => {
    try {
      const response = await api.get("/contacts");
      setContacts(response.data);
    } catch (error) {
      Alert.alert("Erro ao buscar contatos", error.message);
    }
  };

  // Função para adicionar contato
  const addContact = async () => {
    if (!name.trim() || !phone.trim() || !email.trim()) {
      Alert.alert("Atenção", "Preencha todos os campos!");
      return;
    }

    try {
      // Adiciona contato
      await api.post("/contacts", { name, phone, email });

      // Limpa campos
      setName("");
      setPhone("");
      setEmail("");

      // Atualiza lista
      fetchContacts();
    } catch (error) {
      Alert.alert("Erro ao adicionar contato", error.message);
    }
  };

  // Função para excluir contato
  const deleteContact = async (id) => {
    try {
      await api.delete(`/contacts/${id}`);
      fetchContacts();
    } catch (error) {
      Alert.alert("Erro ao excluir contato", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📱 Lista de Contatos</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Telefone"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={styles.button} onPress={addContact}>
        <Text style={styles.buttonText}>Adicionar Contato</Text>
      </TouchableOpacity>

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.contactItem}>
            <Text style={styles.contactText}>
              {item.name} - {item.phone} - {item.email}
            </Text>
            <TouchableOpacity onPress={() => deleteContact(item.id)}>
              <Text style={styles.deleteButton}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>Nenhum contato salvo.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
  },
  contactItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  contactText: {
    fontSize: 16,
    flexShrink: 1,
  },
  deleteButton: {
    color: "red",
    fontWeight: "bold",
  },
});

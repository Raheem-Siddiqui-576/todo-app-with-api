"use client"
import { useState, useEffect } from "react"
import axios from "axios"

function Page() {
  // ✅ States
  const [userData, setUserData] = useState([])
  const [inp, setInp] = useState("")
  const [flag, setFlag] = useState(true)  // true = Add mode, false = Edit mode
  const [editId, setEditId] = useState(0)

  // ✅ GET - Fetch all users on page load
  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = () => {
    axios.get("https://todo-app-with-api-eight.vercel.app/api/users")
      .then((response) => {
        setUserData(response.data.data)
      })
      .catch((error) => console.log("❌ Fetch Error:", error))
  }

  // ✅ POST - Add new task
  const addProduct = () => {
    if (!inp.trim()) {
      alert("⚠️ Please enter a task!")
      return
    }
    
    axios.post("https://todo-app-with-api-eight.vercel.app/api/users", {
      name: inp.trim()
    })
    .then((response) => {
      setUserData(response.data.data)
      setInp("")  // ✅ Clear input
    })
    .catch((error) => {
      console.log("❌ Add Error:", error)
      alert("⚠️ Failed to add task!")
    })
  }

  // ✅ Edit - Enter edit mode
  const editFun = (index, id) => {
    setEditId(id)
    setInp(userData[index].name)
    setFlag(false)  // ✅ Switch to update mode
  }

  // ✅ PUT - Update task
  const updateFun = () => {
    if (!inp.trim()) {
      alert("⚠️ Please enter a task!")
      return
    }
    
    axios.put("https://todo-app-with-api-eight.vercel.app/api/users", {
      id: editId,
      name: inp.trim()
    })
    .then((response) => {
      setUserData(response.data.data)
      setInp("")
      setFlag(true)  // ✅ Switch back to add mode
    })
    .catch((error) => {
      console.log("❌ Update Error:", error)
      alert("⚠️ Failed to update task!")
    })
  }

  // ✅ DELETE - Delete task
  const deleteFun = (currentId) => {
    if (!confirm("⚠️ Are you sure you want to delete this task?")) {
      return
    }
    
    axios.delete("https://todo-app-with-api-eight.vercel.app/api/users", {
      data: { id: currentId }
    })
    .then((response) => {
      setUserData(response.data.data)
    })
    .catch((error) => {
      console.log("❌ Delete Error:", error)
      alert("⚠️ Failed to delete task!")
    })
  }

  // ✅ Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      flag ? addProduct() : updateFun()
    }
  }

  return (
    <div style={styles.container}>
      {/* ✅ Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>📋 My Todo List</h1>
        <p style={styles.subtitle}>Stay organized, stay productive!</p>
        <p style={styles.count}>📊 Total Tasks: {userData.length}</p>
      </div>

      {/* ✅ Input Section */}
      <div style={styles.inputSection}>
        <div style={styles.inputWrapper}>
          <input
            type="text"
            value={inp}
            onChange={(e) => setInp(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={flag ? "✏️ Add a new task..." : "✏️ Update your task..."}
            style={styles.input}
          />
          <button
            onClick={flag ? addProduct : updateFun}
            style={flag ? styles.addBtn : styles.updateBtn}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)"
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)"
            }}
          >
            {flag ? "➕ Add Task" : "🔄 Update Task"}
          </button>
        </div>
        {!flag && (
          <button
            onClick={() => {
              setFlag(true)
              setInp("")
            }}
            style={styles.cancelBtn}
          >
            ❌ Cancel
          </button>
        )}
      </div>

      {/* ✅ Task List */}
      <div style={styles.listContainer}>
        {userData.length === 0 ? (
          <div style={styles.emptyState}>
            <span style={styles.emptyIcon}>📭</span>
            <p style={styles.emptyText}>No tasks yet! Add your first task above.</p>
          </div>
        ) : (
          userData.map((item, index) => (
            <div
              key={item.id}
              style={styles.taskCard}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateX(5px)"
                e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)"
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateX(0)"
                e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.15)"
              }}
            >
              <div style={styles.taskContent}>
                 <span style={styles.taskName}>{item.name}</span>
              </div>

              <div style={styles.taskActions}>
                <button
                  onClick={() => editFun(index, item.id)}
                  style={styles.editBtn}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#2563eb"
                    e.target.style.color = "white"
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "transparent"
                    e.target.style.color = "#2563eb"
                  }}
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => deleteFun(item.id)}
                  style={styles.deleteBtn}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#dc2626"
                    e.target.style.color = "white"
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "transparent"
                    e.target.style.color = "#dc2626"
                  }}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// ✅ Professional UI Styles
const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#0f172a",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },
  header: {
    textAlign: "center",
    marginBottom: "40px",
    backgroundColor: "#1e293b",
    padding: "30px 50px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
    border: "1px solid #334155",
    width: "100%",
    maxWidth: "600px"
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "#f1f5f9",
    margin: "0",
    textShadow: "0 2px 10px rgba(99, 102, 241, 0.3)",
    letterSpacing: "1px"
  },
  subtitle: {
    fontSize: "0.95rem",
    color: "#94a3b8",
    margin: "8px 0 12px 0"
  },
  count: {
    fontSize: "0.85rem",
    color: "#a5b4fc",
    backgroundColor: "#312e81",
    padding: "4px 16px",
    borderRadius: "20px",
    display: "inline-block",
    margin: "0"
  },
  inputSection: {
    width: "100%",
    maxWidth: "600px",
    marginBottom: "30px"
  },
  inputWrapper: {
    display: "flex",
    gap: "12px",
    backgroundColor: "#1e293b",
    padding: "8px",
    borderRadius: "16px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
    border: "1px solid #334155"
  },
  input: {
    flex: 1,
    padding: "14px 20px",
    fontSize: "1rem",
    border: "none",
    borderRadius: "12px",
    outline: "none",
    backgroundColor: "#0f172a",
    color: "#f1f5f9",
    transition: "all 0.3s ease"
  },
  addBtn: {
    padding: "14px 28px",
    backgroundColor: "#6366f1",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(99, 102, 241, 0.4)"
  },
  updateBtn: {
    padding: "14px 28px",
    backgroundColor: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 15px rgba(245, 158, 11, 0.4)"
  },
  cancelBtn: {
    marginTop: "10px",
    padding: "8px 20px",
    backgroundColor: "transparent",
    color: "#ef4444",
    border: "1.5px solid #ef4444",
    borderRadius: "10px",
    fontSize: "0.9rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  listContainer: {
    width: "100%",
    maxWidth: "600px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  taskCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: "16px 20px",
    borderRadius: "14px",
    transition: "all 0.3s ease",
    border: "1px solid #334155",
    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
    cursor: "default"
  },
  taskContent: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    flex: 1
  },
  taskId: {
    backgroundColor: "#312e81",
    color: "#a5b4fc",
    padding: "4px 12px",
    borderRadius: "8px",
    fontSize: "0.75rem",
    fontWeight: "600",
    minWidth: "35px",
    textAlign: "center"
  },
  taskName: {
    fontSize: "1.05rem",
    color: "#f1f5f9",
    fontWeight: "500",
    wordBreak: "break-word"
  },
  taskActions: {
    display: "flex",
    gap: "8px"
  },
  editBtn: {
    padding: "8px 16px",
    backgroundColor: "transparent",
    color: "#2563eb",
    border: "1.5px solid #2563eb",
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  deleteBtn: {
    padding: "8px 16px",
    backgroundColor: "transparent",
    color: "#dc2626",
    border: "1.5px solid #dc2626",
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  emptyState: {
    textAlign: "center",
    backgroundColor: "#1e293b",
    padding: "50px 20px",
    borderRadius: "16px",
    border: "1px solid #334155"
  },
  emptyIcon: {
    fontSize: "4rem",
    display: "block",
    marginBottom: "10px"
  },
  emptyText: {
    color: "#94a3b8",
    fontSize: "1.1rem",
    margin: "0"
  }
}

export default Page
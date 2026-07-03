"use client";

import { useState } from "react";
import { observer } from "mobx-react-lite";
import {
  Container,
  Typography,
  Box,
  Button,
  TextField,
  IconButton,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Checkbox,
  Divider,
  Stack,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveIcon from "@mui/icons-material/Remove";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Link from "next/link";

// 🔹 Import stores
import { counterStore } from "./stores/counterStore";
import { todoStore } from "./stores/todoStore";

// ✅ observer() ทำให้ component re-render อัตโนมัติเมื่อ observable เปลี่ยน
const LearnMobxPage = observer(() => {
  const [todoInput, setTodoInput] = useState("");

  const handleAddTodo = () => {
    const trimmed = todoInput.trim();
    if (trimmed) {
      todoStore.addTodo(trimmed);
      setTodoInput("");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", pb: 6 }}>
      {/* Header */}
      <Box
        sx={{
          py: 3,
          px: 2,
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          bgcolor: "rgba(11, 14, 23, 0.85)",
          backdropFilter: "blur(20px)",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <Container maxWidth="md">
          <Stack direction="row" sx={{ alignItems: "center" }} spacing={2}>
            <IconButton component={Link} href="/" sx={{ color: "primary.main" }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                background: "linear-gradient(135deg, #6C63FF, #00D9A6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              📘 Learn MobX
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ mt: 4 }}>
        {/* ======================== */}
        {/* SECTION 1: Counter Store */}
        {/* ======================== */}
        <Card
          sx={{
            mb: 4,
            background:
              "linear-gradient(135deg, rgba(108,99,255,0.08), rgba(0,217,166,0.05))",
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              🔢 Counter Store
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3 }}
            >
              ตัวอย่าง observable, action, computed — กดปุ่มแล้วดูค่าเปลี่ยนแบบ
              reactive
            </Typography>

            {/* Counter Display */}
            <Box sx={{ textAlign: "center", mb: 3 }}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  color: counterStore.isPositive
                    ? "success.main"
                    : counterStore.count < 0
                      ? "error.main"
                      : "text.primary",
                  transition: "color 0.3s ease",
                }}
              >
                {counterStore.count}
              </Typography>
              <Chip
                label={`Double: ${counterStore.doubleCount}`}
                size="small"
                sx={{
                  mt: 1,
                  bgcolor: "hsla(243, 100%, 69%, 0.15)",
                  color: "primary.light",
                  fontWeight: 600,
                }}
              />
            </Box>

            {/* Counter Buttons */}
            <Stack
              direction="row"
              spacing={1.5}
              sx={{ justifyContent: "center" }}
            >
              <Button
                variant="outlined"
                startIcon={<RemoveIcon />}
                onClick={() => counterStore.decrement()}
                sx={{ minWidth: 100 }}
              >
                -1
              </Button>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => counterStore.increment()}
                sx={{ minWidth: 100 }}
              >
                +1
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => counterStore.incrementBy(5)}
                sx={{ minWidth: 100 }}
              >
                +5
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<RestartAltIcon />}
                onClick={() => counterStore.reset()}
              >
                Reset
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* ======================== */}
        {/* SECTION 2: Todo Store   */}
        {/* ======================== */}
        <Card
          sx={{
            background:
              "linear-gradient(135deg, rgba(0,217,166,0.08), rgba(108,99,255,0.05))",
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              ✅ Todo Store
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              ตัวอย่างจัดการ observable array — เพิ่ม, ลบ, toggle สถานะ
            </Typography>

            {/* Stats */}
            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
              <Chip
                label={`ทั้งหมด: ${todoStore.totalCount}`}
                size="small"
                variant="outlined"
              />
              <Chip
                label={`เสร็จแล้ว: ${todoStore.completedCount}`}
                size="small"
                color="success"
                variant="outlined"
              />
              <Chip
                label={`ค้างอยู่: ${todoStore.pendingCount}`}
                size="small"
                color="warning"
                variant="outlined"
              />
            </Stack>

            {/* Add Todo Input */}
            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
              <TextField
                size="small"
                fullWidth
                placeholder="เพิ่ม todo ใหม่..."
                value={todoInput}
                onChange={(e) => setTodoInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddTodo();
                }}
              />
              <Button
                variant="contained"
                onClick={handleAddTodo}
                sx={{ minWidth: 80 }}
              >
                <AddIcon />
              </Button>
            </Stack>

            {/* Todo List */}
            {todoStore.todos.length === 0 ? (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textAlign: "center", py: 3, fontStyle: "italic" }}
              >
                ยังไม่มี todo — ลองเพิ่มดูสิ!
              </Typography>
            ) : (
              <List dense>
                {todoStore.todos.map((todo, index) => (
                  <Box key={todo.id}>
                    {index > 0 && (
                      <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />
                    )}
                    <ListItem
                      sx={{
                        borderRadius: 1,
                        opacity: todo.completed ? 0.5 : 1,
                        transition: "opacity 0.2s ease",
                      }}
                    >
                      <Checkbox
                        edge="start"
                        checked={todo.completed}
                        onChange={() => todoStore.toggleTodo(todo.id)}
                        sx={{ color: "primary.main" }}
                      />
                      <ListItemText
                        primary={todo.text}
                        sx={{
                          textDecoration: todo.completed
                            ? "line-through"
                            : "none",
                        }}
                      />
                      <ListItemSecondaryAction>
                        <IconButton
                          edge="end"
                          size="small"
                          onClick={() => todoStore.removeTodo(todo.id)}
                          sx={{
                            color: "error.main",
                            "&:hover": {
                              bgcolor: "rgba(255,82,82,0.1)",
                            },
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  </Box>
                ))}
              </List>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
});

export default LearnMobxPage;

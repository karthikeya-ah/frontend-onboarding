import {
  Box,
  Drawer,
  List,
  ListItemButton,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import CarsList from "../pages/CarsList";
import TrucksList from "../pages/TrucksList";

export function App() {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ display: "flex" }}>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6">Fleet Management</Typography>
        </Toolbar>
      </AppBar>

      <Drawer open={open} onClose={() => setOpen(false)}>
        <List>
          <ListItemButton
            component={Link}
            to="/cars"
            onClick={() => setOpen(false)}
          >
            Cars
          </ListItemButton>
          <ListItemButton
            component={Link}
            to="/trucks"
            onClick={() => setOpen(false)}
          >
            Trucks
          </ListItemButton>
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        <Routes>
          <Route path="/cars" element={<CarsList />} />
          <Route path="/trucks" element={<TrucksList />} />
        </Routes>
      </Box>
    </Box>
  );
}

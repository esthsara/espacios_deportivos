import React from "react";
import { Card, CardMedia, CardContent, Typography } from "@mui/material";

export default function ImagenArea({ src, nombre }) {
  return (
    <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="200"
        image={src || "https://via.placeholder.com/400x200"}
        alt={nombre || "Imagen del área"}
        sx={{ objectFit: "cover" }}
      />
      {nombre && (
        <CardContent>
          <Typography variant="h6" align="center">
            {nombre}
          </Typography>
        </CardContent>
      )}
    </Card>
  );
}

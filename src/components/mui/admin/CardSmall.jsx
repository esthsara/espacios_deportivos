import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';

export default function ActionAreaCard() {
  return (
    <Card sx={{ maxWidth: 665 }}>
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Descripcion
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          El area deportiva cuenta con 10 canchas, 5 piscinas y un gimnasio totalmente equipado.
          El establecimiento esta en buenas condiciones y es administrado por personal capacitado.
        </Typography>
      </CardContent>
      
      {/* Botón dentro de la Card */}
      <CardActions>
        <Button 
          size="small" 
          color="primary"
          variant="contained"
          sx={{ ml: 1, mb: 1 }}
        >
          Editar
        </Button>
      </CardActions>
    </Card>
  );
}
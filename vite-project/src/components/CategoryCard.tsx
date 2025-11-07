import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import type { WasteByCategory } from '../types';

interface CategoryCardProps {
  data: WasteByCategory;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ data }) => {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="div">
          {data.category}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Total desperdiçado: {data.totalWeight.toFixed(2)} kg
        </Typography>
      </CardContent>
    </Card>
  );
};

export default CategoryCard;
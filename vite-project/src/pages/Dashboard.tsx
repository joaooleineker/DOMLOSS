import React, { useEffect, useState } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Paper
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import CategoryCard from '../components/CategoryCard';
import type { WasteByCategory, DailyWaste } from '../types';
import api from '../services/api';

const Dashboard: React.FC = () => {
  const [wasteByCategory, setWasteByCategory] = useState<WasteByCategory[]>([]);
  const [dailyWaste, setDailyWaste] = useState<DailyWaste[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoryData, dailyData] = await Promise.all([
          api.get('/dashboard/by-category'),
          api.get('/dashboard/high-waste-days')
        ]);

        setWasteByCategory(categoryData.data);
        setDailyWaste(dailyData.data);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {/* Cards de Categoria */}
        {wasteByCategory.map((category) => (
          <Grid item xs={12} sm={6} md={4} key={category.category}>
            <CategoryCard data={category} />
          </Grid>
        ))}

        {/* Gráfico de Evolução */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Evolução do Desperdício
            </Typography>
            <Box sx={{ height: 300 }}>
              <LineChart
                width={800}
                height={300}
                data={dailyWaste}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="totalWeight"
                  stroke="#8884d8"
                  name="Peso Total (kg)"
                />
              </LineChart>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
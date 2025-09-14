import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// CORS middleware
app.use('*', cors({
  origin: '*',
  allowHeaders: ['*'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
}));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// AI-powered attendance prediction
app.post('/make-server-74900d2e/predict-attendance', async (c) => {
  try {
    const { eventId, registrations, historicalData } = await c.req.json();
    
    // Simulate AI prediction logic
    const baseAttendance = registrations * 0.85; // 85% show-up rate
    const seasonalFactor = Math.random() * 0.2 + 0.9; // 0.9-1.1 multiplier
    const weatherFactor = Math.random() * 0.15 + 0.92; // Weather impact
    
    const predictedAttendance = Math.round(baseAttendance * seasonalFactor * weatherFactor);
    const confidence = Math.round((85 + Math.random() * 10)); // 85-95% confidence
    
    // Store prediction in KV store
    await kv.set(`prediction:${eventId}`, {
      predicted: predictedAttendance,
      confidence,
      registrations,
      factors: {
        seasonal: seasonalFactor,
        weather: weatherFactor
      },
      timestamp: new Date().toISOString()
    });
    
    return c.json({
      success: true,
      prediction: {
        attendance: predictedAttendance,
        confidence,
        factors: {
          showUpRate: 85,
          seasonal: Math.round((seasonalFactor - 1) * 100),
          weather: Math.round((weatherFactor - 1) * 100)
        }
      }
    });
  } catch (error) {
    console.error('Prediction error:', error);
    return c.json({ error: 'Failed to generate prediction' }, 500);
  }
});

// Smart matchmaking for team formation
app.post('/make-server-74900d2e/find-matches', async (c) => {
  try {
    const { userId, skills, interests, goals } = await c.req.json();
    
    // Get all users for matching
    const allUsers = await kv.getByPrefix('user:');
    
    // Simulate AI matching algorithm
    const matches = allUsers
      .filter(user => user.id !== userId)
      .map(user => {
        const skillMatch = calculateSkillMatch(skills, user.skills || []);
        const interestMatch = calculateInterestMatch(interests, user.interests || []);
        const goalMatch = calculateGoalMatch(goals, user.goals || []);
        
        const overallMatch = Math.round((skillMatch + interestMatch + goalMatch) / 3);
        
        return {
          ...user,
          matchScore: overallMatch,
          breakdown: {
            skills: skillMatch,
            interests: interestMatch,
            goals: goalMatch
          }
        };
      })
      .filter(user => user.matchScore > 70)
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 10);
    
    return c.json({
      success: true,
      matches
    });
  } catch (error) {
    console.error('Matching error:', error);
    return c.json({ error: 'Failed to find matches' }, 500);
  }
});

// Carbon footprint calculation
app.post('/make-server-74900d2e/calculate-carbon', async (c) => {
  try {
    const { eventId, attendees, venue, catering, materials } = await c.req.json();
    
    // Carbon footprint calculation factors (kg CO2)
    const factors = {
      travel: {
        local: 0.1,     // per km
        domestic: 0.2,  // per km
        international: 0.3 // per km
      },
      venue: {
        electricity: 0.5, // per kWh
        heating: 0.2      // per kWh
      },
      catering: {
        meat: 2.5,      // per serving
        vegetarian: 0.8, // per serving
        vegan: 0.5      // per serving
      },
      materials: {
        paper: 0.001,   // per sheet
        plastic: 0.002  // per item
      }
    };
    
    // Calculate emissions
    const travelEmissions = calculateTravelEmissions(attendees, factors.travel);
    const venueEmissions = calculateVenueEmissions(venue, factors.venue);
    const cateringEmissions = calculateCateringEmissions(catering, factors.catering);
    const materialEmissions = calculateMaterialEmissions(materials, factors.materials);
    
    const totalEmissions = travelEmissions + venueEmissions + cateringEmissions + materialEmissions;
    
    // Generate green alternatives
    const alternatives = generateGreenAlternatives({
      travel: travelEmissions,
      venue: venueEmissions,
      catering: cateringEmissions,
      materials: materialEmissions
    });
    
    // Store carbon data
    await kv.set(`carbon:${eventId}`, {
      total: totalEmissions,
      breakdown: {
        travel: travelEmissions,
        venue: venueEmissions,
        catering: cateringEmissions,
        materials: materialEmissions
      },
      alternatives,
      timestamp: new Date().toISOString()
    });
    
    return c.json({
      success: true,
      carbonFootprint: {
        total: Math.round(totalEmissions),
        breakdown: {
          travel: Math.round(travelEmissions),
          venue: Math.round(venueEmissions),
          catering: Math.round(cateringEmissions),
          materials: Math.round(materialEmissions)
        },
        alternatives
      }
    });
  } catch (error) {
    console.error('Carbon calculation error:', error);
    return c.json({ error: 'Failed to calculate carbon footprint' }, 500);
  }
});

// Dynamic pricing algorithm
app.post('/make-server-74900d2e/calculate-price', async (c) => {
  try {
    const { eventId, basePrice, registrations, capacity, daysUntilEvent } = await c.req.json();
    
    // Dynamic pricing factors
    const capacityRatio = registrations / capacity;
    const timeMultiplier = daysUntilEvent < 30 ? 1.2 : daysUntilEvent < 60 ? 1.1 : 1.0;
    const demandMultiplier = capacityRatio > 0.8 ? 1.3 : capacityRatio > 0.6 ? 1.15 : 1.0;
    
    // Calculate final price
    const dynamicPrice = Math.round(basePrice * timeMultiplier * demandMultiplier);
    
    // Store pricing data
    await kv.set(`pricing:${eventId}`, {
      basePrice,
      dynamicPrice,
      factors: {
        time: timeMultiplier,
        demand: demandMultiplier,
        capacity: capacityRatio
      },
      timestamp: new Date().toISOString()
    });
    
    return c.json({
      success: true,
      pricing: {
        basePrice,
        dynamicPrice,
        factors: {
          timeMultiplier,
          demandMultiplier,
          capacityRatio: Math.round(capacityRatio * 100)
        }
      }
    });
  } catch (error) {
    console.error('Pricing calculation error:', error);
    return c.json({ error: 'Failed to calculate dynamic price' }, 500);
  }
});

// Helper functions
function calculateSkillMatch(skills1: string[], skills2: string[]): number {
  const commonSkills = skills1.filter(skill => skills2.includes(skill));
  return Math.round((commonSkills.length / Math.max(skills1.length, skills2.length)) * 100);
}

function calculateInterestMatch(interests1: string[], interests2: string[]): number {
  const commonInterests = interests1.filter(interest => interests2.includes(interest));
  return Math.round((commonInterests.length / Math.max(interests1.length, interests2.length)) * 100);
}

function calculateGoalMatch(goals1: string[], goals2: string[]): number {
  const commonGoals = goals1.filter(goal => goals2.includes(goal));
  return Math.round((commonGoals.length / Math.max(goals1.length, goals2.length)) * 100);
}

function calculateTravelEmissions(attendees: any[], factors: any): number {
  return attendees.reduce((total, attendee) => {
    const distance = attendee.distance || 0;
    const mode = attendee.travelMode || 'local';
    return total + (distance * factors[mode]);
  }, 0);
}

function calculateVenueEmissions(venue: any, factors: any): number {
  const electricity = venue.electricityUsage || 0;
  const heating = venue.heatingUsage || 0;
  return (electricity * factors.electricity) + (heating * factors.heating);
}

function calculateCateringEmissions(catering: any, factors: any): number {
  const meat = catering.meatServings || 0;
  const vegetarian = catering.vegetarianServings || 0;
  const vegan = catering.veganServings || 0;
  
  return (meat * factors.meat) + (vegetarian * factors.vegetarian) + (vegan * factors.vegan);
}

function calculateMaterialEmissions(materials: any, factors: any): number {
  const paper = materials.paperSheets || 0;
  const plastic = materials.plasticItems || 0;
  return (paper * factors.paper) + (plastic * factors.plastic);
}

function generateGreenAlternatives(emissions: any) {
  return [
    {
      category: 'Transportation',
      suggestion: 'Group shuttle services',
      reduction: Math.round(emissions.travel * 0.35),
      feasibility: 85
    },
    {
      category: 'Catering',
      suggestion: 'Plant-based menu options',
      reduction: Math.round(emissions.catering * 0.6),
      feasibility: 92
    },
    {
      category: 'Materials',
      suggestion: 'Digital-only materials',
      reduction: Math.round(emissions.materials * 0.8),
      feasibility: 95
    },
    {
      category: 'Energy',
      suggestion: '100% renewable energy',
      reduction: Math.round(emissions.venue * 0.7),
      feasibility: 78
    }
  ];
}

export default app;
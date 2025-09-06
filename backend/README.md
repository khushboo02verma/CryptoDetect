# Zenith Cipher Sense Backend API

A comprehensive backend API for the Zenith Cipher Sense crypto crime detection dashboard, built with Node.js, Express, and TypeScript.

## Features

- **Transaction Management**: Full CRUD operations for transaction data
- **Advanced Filtering**: Search, filter, and sort transactions by multiple criteria
- **Risk Assessment**: Real-time risk scoring and flagging
- **Pagination**: Efficient data pagination for large datasets
- **Security**: CORS protection, input validation, and error handling
- **Mock Database**: Realistic transaction data for development and testing

## API Endpoints

### Transactions
- `GET /api/transactions` - Get all transactions with filtering and pagination
- `GET /api/transactions/:id` - Get a specific transaction
- `POST /api/transactions` - Create a new transaction
- `PUT /api/transactions/:id` - Update a transaction
- `DELETE /api/transactions/:id` - Delete a transaction
- `POST /api/transactions/:id/actions` - Perform actions (approve, reject, flag, unflag)

### Statistics
- `GET /api/transactions/stats/summary` - Get transaction statistics

### Health Check
- `GET /health` - API health status

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3001`

## Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:8081
```

## API Usage Examples

### Get Transactions with Filtering
```bash
curl "http://localhost:3001/api/transactions?search=crypto&paymentMethod=CRYPTO&page=1&limit=10"
```

### Create a New Transaction
```bash
curl -X POST http://localhost:3001/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USR_1234",
    "username": "test_user",
    "amount": 1000,
    "paymentMethod": "CARD",
    "description": "Test transaction"
  }'
```

### Approve a Transaction
```bash
curl -X POST http://localhost:3001/api/transactions/TXN_001/actions \
  -H "Content-Type: application/json" \
  -d '{"action": "approve"}'
```

## Data Structure

### Transaction Object
```typescript
interface Transaction {
  id: string;
  date: string;
  time: string;
  userId: string;
  username: string;
  amount: number;
  paymentMethod: 'CARD' | 'NET_BANKING' | 'CRYPTO' | 'WALLET';
  status: 'COMPLETED' | 'PENDING' | 'FAILED' | 'FLAGGED';
  description: string;
  riskScore: number;
  createdAt: string;
  updatedAt: string;
  ipAddress?: string;
  location?: string;
  deviceInfo?: string;
  bankDetails?: object;
  cryptoDetails?: object;
  cardDetails?: object;
}
```

## Development

### Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Mock Data
The API includes a comprehensive mock database with:
- 58+ realistic transactions
- Various payment methods and statuses
- Risk scores and detailed metadata
- Geographic and device information

## Production Deployment

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## Security Features

- **CORS Protection**: Configured for frontend domain
- **Input Validation**: Request body validation
- **Error Handling**: Comprehensive error responses
- **Helmet**: Security headers
- **Rate Limiting**: (Can be added for production)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details


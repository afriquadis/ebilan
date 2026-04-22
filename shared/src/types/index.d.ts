export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: 'user' | 'admin' | 'moderator';
    createdAt: Date;
    updatedAt: Date;
    profileImage?: string;
    phone?: string;
}
export interface BilanData {
    id: string;
    userId: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    height?: number;
    weight?: number;
    symptoms: SymptomData;
    riskAssessment: RiskAssessment;
    recommendations: string[];
    productRecommendations: string[];
    createdAt: Date;
    updatedAt: Date;
}
export interface SymptomData {
    cardiovascular: string[];
    respiratory: string[];
    digestive: string[];
    urinary: string[];
    nervous: string[];
    immune: string[];
    hormonal: string[];
    emotional: string[];
    general: string[];
}
export interface RiskAssessment {
    level: 'low' | 'moderate' | 'high';
    affectedSystems: string[];
    description: string;
    alerts?: string[];
}
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    benefits: string[];
    category: string;
    stock: number;
    rating: number;
    reviews: number;
    createdAt: Date;
}
export interface Post {
    id: string;
    userId: string;
    userName: string;
    userImage?: string;
    content: string;
    type: 'text' | 'image' | 'video' | 'testimonial';
    media?: string[];
    likes: number;
    comments: Comment[];
    createdAt: Date;
    updatedAt: Date;
}
export interface Comment {
    id: string;
    userId: string;
    userName: string;
    content: string;
    createdAt: Date;
}
export interface CartItem {
    productId: string;
    quantity: number;
    price: number;
}
export interface Order {
    id: string;
    userId: string;
    items: CartItem[];
    totalPrice: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    createdAt: Date;
    updatedAt: Date;
}
export interface Prescription {
    id: string;
    userId: string;
    bilanId: string;
    medications: string[];
    recommendations: string[];
    createdAt: Date;
}
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    statusCode: number;
}
export interface LoginRequest {
    email: string;
    password: string;
}
export interface SignupRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
}
export interface AuthResponse {
    user: User;
    token: string;
}
//# sourceMappingURL=index.d.ts.map
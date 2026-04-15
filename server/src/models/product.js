import {Schema, model} from 'mongoose';

const productModel = new Schema({
    name: {
        type: Schema.Types.String
    },
    category: {
        type: Schema.Types.String
    },
    price: {
        type: Schema.Types.Number
    },
    quantity: {
        type: Schema.Types.Number
    },
    description: {
        type: Schema.Types.String
    }
}, {timestamps: true});

export const productSchema = model('product', productModel);
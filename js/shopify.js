// shopify.js - Placeholder para integración con Shopify Storefront API

class ShopifyClient {
    constructor() {
        this.storefrontAccessToken = 'TU_TOKEN_DE_ACCESO';
        this.endpoint = 'https://TU-TIENDA.myshopify.com/api/2024-01/graphql.json';
    }

    async query(query, variables = {}) {
        const response = await fetch(this.endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Shopify-Storefront-Access-Token': this.storefrontAccessToken
            },
            body: JSON.stringify({ query, variables })
        });
        return response.json();
    }

    async getProductsByCollection(collectionHandle) {
        const query = `
            query getProducts($handle: String!) {
                collection(handle: $handle) {
                    products(first: 20) {
                        edges {
                            node {
                                id
                                title
                                handle
                                description
                                priceRange {
                                    minVariantPrice {
                                        amount
                                        currencyCode
                                    }
                                }
                                images(first: 1) {
                                    edges {
                                        node {
                                            transformedSrc
                                            altText
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        `;
        
        const data = await this.query(query, { handle: collectionHandle });
        return data.data.collection.products.edges.map(edge => edge.node);
    }

    async getProductByHandle(handle) {
        const query = `
            query getProduct($handle: String!) {
                product(handle: $handle) {
                    id
                    title
                    description
                    descriptionHtml
                    priceRange {
                        minVariantPrice {
                            amount
                            currencyCode
                        }
                    }
                    images(first: 5) {
                        edges {
                            node {
                                transformedSrc
                                altText
                            }
                        }
                    }
                }
            }
        `;
        
        const data = await this.query(query, { handle });
        return data.data.product;
    }
}

// Uso futuro:
// const shopify = new ShopifyClient();
// const rolexProducts = await shopify.getProductsByCollection('rolex');
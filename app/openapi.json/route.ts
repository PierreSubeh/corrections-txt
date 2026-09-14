import { NextResponse } from 'next/server';
import { SITE_URL } from '@/lib/site';

export function GET() {
  const doc = JSON.parse(`{
  "openapi": "3.1.0",
  "info": {
    "title": "corrections.txt public registry API",
    "version": "1.0.0",
    "description": "Open API for the CORRECTIONS/1.0 public registry. Registry data is CC0. Spec: ${SITE_URL}/spec",
    "contact": {
      "email": "hello@xfirm.io"
    },
    "license": {
      "name": "CC0-1.0",
      "identifier": "CC0-1.0"
    }
  },
  "servers": [
    {
      "url": "${SITE_URL}"
    }
  ],
  "paths": {
    "/api/registry.json": {
      "get": {
        "summary": "All verified correction records",
        "operationId": "listCorrections",
        "responses": {
          "200": {
            "description": "Registry with verified records, newest first"
          }
        }
      }
    },
    "/api/registry": {
      "post": {
        "summary": "Submit a correction record",
        "operationId": "submitCorrection",
        "description": "Re-validated against CORRECTIONS/1.0, then verified by fetching the publisher domain's live corrections.json. Nothing publishes until verification passes.",
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": [
                  "publisher",
                  "record"
                ],
                "properties": {
                  "publisher": {
                    "type": "object",
                    "required": [
                      "name",
                      "domain"
                    ],
                    "properties": {
                      "name": {
                        "type": "string"
                      },
                      "domain": {
                        "type": "string"
                      }
                    }
                  },
                  "record": {
                    "$ref": "${SITE_URL}/schema.json#/$defs/record"
                  }
                }
              }
            }
          }
        },
        "responses": {
          "200": {
            "description": "Accepted; verified flag indicates domain verification"
          },
          "422": {
            "description": "Record does not conform"
          }
        }
      }
    },
    "/api/check": {
      "get": {
        "summary": "Validate a live domain's corrections desk",
        "operationId": "checkDomain",
        "parameters": [
          {
            "name": "domain",
            "in": "query",
            "required": true,
            "schema": {
              "type": "string"
            }
          }
        ],
        "responses": {
          "200": {
            "description": "Validation summary and the fetched file when present"
          }
        }
      }
    },
    "/feed.xml": {
      "get": {
        "summary": "Registry RSS feed",
        "operationId": "registryRss",
        "responses": {
          "200": {
            "description": "RSS 2.0 of new verified corrections"
          }
        }
      }
    },
    "/schema.json": {
      "get": {
        "summary": "CORRECTIONS/1.0 JSON Schema",
        "operationId": "schema",
        "responses": {
          "200": {
            "description": "JSON Schema 2020-12"
          }
        }
      }
    }
  }
}`);
  return NextResponse.json(doc, { headers: { 'Access-Control-Allow-Origin': '*' } });
}

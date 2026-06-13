import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovMizorampoliceApi implements ICredentialType {
        name = 'N8nDevApisetuGovMizorampoliceApi';

        displayName = 'Apisetu Gov Mizorampolice API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovMizorampolice/apisetu-gov-mizorampolice.svg', dark: 'file:../nodes/ApisetuGovMizorampolice/apisetu-gov-mizorampolice.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/mizorampolice/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/mizorampolice/v3',
                        description: 'The base URL of your Apisetu Gov Mizorampolice API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}

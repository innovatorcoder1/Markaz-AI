import { MessageSquare, Star, Brain, Hexagon, Globe, Zap, Cpu } from 'lucide-react';

export const AI_MODELS = [
    {
        id: 'openai',
        name: 'ChatGPT',
        icon: MessageSquare,
        color: '#10a37f',
        models: [
            { id: 'gpt-5.2', name: 'GPT-5.2', description: 'Next generation capabilities', type: 'advanced', executions: 'Unlimited' },
            { id: 'gpt-5', name: 'GPT-5', description: 'Advanced reasoning engine', type: 'advanced', executions: 'Unlimited' },
            { id: 'gpt-4o-mini', name: 'GPT-4o Mini', description: 'Fast & cost-effective', type: 'basic', executions: 'Unlimited' }
        ]
    },
    {
        id: 'google',
        name: 'Gemini',
        icon: Star,
        color: '#4285F4',
        models: [
            { id: 'gemini-3-pro', name: 'Gemini 3 Pro', description: 'Google\'s most capable AI', type: 'advanced', executions: 'Unlimited' },
            { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'High speed, low latency', type: 'basic', executions: 'Unlimited' },
            { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash', description: 'Efficient reasoning', type: 'basic', executions: 'Unlimited' }
        ]
    },
    {
        id: 'anthropic',
        name: 'Claude',
        icon: Brain,
        color: '#d97757',
        models: [
            { id: 'claude-opus-4.5', name: 'Claude Opus 4.5', description: 'Most powerful model', type: 'advanced', executions: 'Unlimited' },
            { id: 'claude-sonnet-4.5', name: 'Claude Sonnet 4.5', description: 'Balanced intelligence', type: 'advanced', executions: 'Unlimited' },
            { id: 'claude-haiku-4.5', name: 'Claude Haiku 4.5', description: 'Fastest & compact', type: 'basic', executions: 'Unlimited' }
        ]
    },
    {
        id: 'xai',
        name: 'Grok',
        icon: Hexagon,
        color: '#fff',
        models: [
            { id: 'grok-4-fast', name: 'Grok 4 Fast', description: 'Lightning fast responses', type: 'advanced', executions: 'Unlimited' },
            { id: 'grok-3-mini', name: 'Grok 3 Mini', description: 'Compact & efficient', type: 'basic', executions: 'Unlimited' }
        ]
    },
    {
        id: 'perplexity',
        name: 'Perplexity',
        icon: Globe,
        color: '#22bbaa',
        models: [
            { id: 'sonar-pro', name: 'Sonar Pro', description: 'Deep search capabilities', type: 'advanced', executions: 'Unlimited' },
            { id: 'sonar-deep-research', name: 'Sonar Deep Research', description: 'Comprehensive analysis', type: 'advanced', executions: 'Unlimited' },
            { id: 'sonar', name: 'Sonar', description: 'Real-time search', type: 'basic', executions: 'Unlimited' }
        ]
    }
];

export const getModelById = (id) => {
    for (const provider of AI_MODELS) {
        const model = provider.models.find(m => m.id === id);
        if (model) return { ...model, providerName: provider.name, providerColor: provider.color, providerIcon: provider.icon };
    }
    // Fallback if ID doesn't match specific model (backward compatibility)
    const provider = AI_MODELS.find(p => p.name === id || p.id === id);
    if (provider) return { ...provider.models[0], providerName: provider.name, providerColor: provider.color, providerIcon: provider.icon };

    return null;
};

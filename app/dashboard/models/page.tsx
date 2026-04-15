'use client'

import React from 'react'
import { Card } from '@/components/ui/card'

export default function ModelsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Federated Models</h1>
        <p className="text-sm text-gray-600 mt-1">View and manage federated learning models</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Cardiovascular Risk Predictor</h3>
          <p className="text-sm text-gray-600 mb-4">
            Federated logistic regression model trained on distributed health data
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-medium text-green-600">Active</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Training Rounds:</span>
              <span className="font-medium">5</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Clients:</span>
              <span className="font-medium">6</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Final Accuracy:</span>
              <span className="font-medium">83.2%</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Model Performance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">Accuracy</span>
                <span className="text-sm font-medium">83.2%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '83.2%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-600">Loss</span>
                <span className="text-sm font-medium">0.42</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Model Architecture</h3>
        <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
          <pre>{`LogisticRegression(
  max_iter=100,
  solver='lbfgs',
  random_state=42
)

Features: 8
- Age
- Gender
- Blood Pressure (Systolic & Diastolic)
- Cholesterol
- Glucose
- BMI
- Smoking Status

Task: Binary Classification
Target: Cardiovascular Risk (0/1)`}</pre>
        </div>
      </Card>
    </div>
  )
}

import request from './index'

export const getWeedMapTiles = (params: { fieldId: string }) => 
  request.get('/weedmap/tiles', { params })

export const getOrthomosaic = (params: { fieldId: string }) => 
  request.get('/weedmap/orthomosaic', { params })

export const getWeedStats = (params: { fieldId: string }) => 
  request.get('/weedmap/stats', { params })
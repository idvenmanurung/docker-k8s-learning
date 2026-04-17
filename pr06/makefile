REGISTRY = localhost:5000
IMAGE    = $(REGISTRY)/learning-app
TAG = $(shell git rev-parse --short HEAD)

build:
	docker build -t $(IMAGE):$(TAG) -t $(IMAGE):latest .

scan:
	trivy image --severity CRITICAL --exit-code 1 $(IMAGE):$(TAG)

push:
	docker push $(IMAGE):$(TAG)
	docker push $(IMAGE):latest

all: build scan push
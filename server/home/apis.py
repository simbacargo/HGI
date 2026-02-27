from rest_framework import serializers
from .models import YouthMembers

class YouthMembersSerializer(serializers.ModelSerializer):
    class Meta:
        model = YouthMembers
        fields = '__all__'
        
        
        
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import YouthMembers

@api_view(['GET', 'POST'])
def youth_member_list(request):
    # GET: List all members
    if request.method == 'GET':
        members = YouthMembers.objects.all()
        serializer = YouthMembersSerializer(members, many=True)
        return Response(serializer.data)

    # POST: Create a new member
    elif request.method == 'POST':
        serializer = YouthMembersSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
def youth_member_detail(request, pk):
    try:
        member = YouthMembers.objects.get(pk=pk)
    except YouthMembers.DoesNotExist:
        return Response({'error': 'Member not found'}, status=status.HTTP_404_NOT_FOUND)

    # GET: Retrieve a single member
    if request.method == 'GET':
        serializer = YouthMembersSerializer(member)
        return Response(serializer.data)

    # PUT: Update a member
    elif request.method == 'PUT':
        serializer = YouthMembersSerializer(member, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # DELETE: Remove a member
    elif request.method == 'DELETE':
        member.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
# string = "chinmay"
# list1= list(string)

# l = 0
# r = len(list1)-1
# while(l<r):
#     temp = list1[l]
#     list1[l] = list1[r] 
#     list1[r] = temp
#     l+=1
#     r-=1
# print(str(list1))

# a = [1,1,2,3,0,2,2,0]
# strek = 0
# maxstrick = 0
# for i in a:
#     if i != 0:
#         strek +=1
#         maxstrick = max(maxstrick,strek)
#     else:
#         strek = 0
        
# print(maxstrick)

# s = "goo**g*l*e"
# new = []
# for i in list(s):
#     if  i != "*":
#         new.append(i)
#     else:
#         continue
# print(str(new))

s="goo**g*l*e"
s2=s.replace("*","")
print(s2)